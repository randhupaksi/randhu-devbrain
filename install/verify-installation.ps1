[CmdletBinding()]
param(
    [string]$DevBrainRoot,
    [ValidateSet('Codex', 'Claude', 'Both')][string]$Tool = 'Both',
    [string]$UserHome = $HOME,
    [string]$CodexHome,
    [string]$CodexSkillsPath,
    [ValidateSet('Text', 'Json', 'Object')][string]$OutputFormat = 'Text'
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

if (-not $DevBrainRoot) { $DevBrainRoot = Split-Path -Parent $PSScriptRoot }
if ([string]::IsNullOrWhiteSpace($UserHome)) { throw 'UserHome must be a non-empty path.' }
if ($PSBoundParameters.ContainsKey('CodexHome') -and [string]::IsNullOrWhiteSpace($CodexHome)) {
    throw 'CodexHome must be a non-empty path when specified.'
}
if ($PSBoundParameters.ContainsKey('CodexSkillsPath') -and [string]::IsNullOrWhiteSpace($CodexSkillsPath)) {
    throw 'CodexSkillsPath must be a non-empty path when specified.'
}
$codexSkillsWereSpecified = $PSBoundParameters.ContainsKey('CodexSkillsPath')
try {
    $requestedRoot = [IO.Path]::GetFullPath($DevBrainRoot)
    $resolvedHome = [IO.Path]::GetFullPath($UserHome)
    if (-not $CodexHome) {
        $CodexHome = if (-not $PSBoundParameters.ContainsKey('UserHome') -and $env:CODEX_HOME) {
            $env:CODEX_HOME
        } else {
            Join-Path $resolvedHome '.codex'
        }
    }
    $CodexHome = [IO.Path]::GetFullPath($CodexHome)
    if ($codexSkillsWereSpecified) { $CodexSkillsPath = [IO.Path]::GetFullPath($CodexSkillsPath) }
    $claudeHome = Join-Path $resolvedHome '.claude'
} catch {
    throw 'A selected source or profile path could not be normalized; no files were changed.'
}
$checks = [Collections.Generic.List[object]]::new()
$sourceSignatures = @{}
$packageVersion = 'unknown'
$sourceValid = $false

function Add-Check([string]$HostName, [string]$Area, [string]$Status, [string]$Detail) {
    $script:checks.Add([pscustomobject]@{
        Host = $HostName
        Check = $Area
        Status = $Status
        Detail = $Detail
    }) | Out-Null
}

function Get-ReparseIssue([string]$Path, [switch]$Tree) {
    try {
        $cursor = [IO.Path]::GetFullPath($Path)
        while ($cursor) {
            if (Test-Path -LiteralPath $cursor) {
                $item = Get-Item -LiteralPath $cursor -Force -ErrorAction Stop
                if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
                    return 'A linked or reparse path is present; the Doctor did not follow it.'
                }
            }
            $parent = Split-Path -Parent $cursor
            if ([string]::IsNullOrWhiteSpace($parent) -or $parent -eq $cursor) { break }
            $cursor = $parent
        }
        if ($Tree -and (Test-Path -LiteralPath $Path -PathType Container)) {
            foreach ($item in Get-ChildItem -LiteralPath $Path -Force -Recurse -ErrorAction Stop) {
                if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
                    return 'Linked content is present; the Doctor did not follow it.'
                }
            }
        }
    } catch {
        return 'The path could not be inspected safely; the Doctor stopped this check.'
    }
    return $null
}

function Get-TreeSignature([string]$Path) {
    if (-not (Test-Path -LiteralPath $Path -PathType Container)) { return '' }
    $prefix = [IO.Path]::GetFullPath($Path).TrimEnd('\','/').Length + 1
    $rows = @(Get-ChildItem -LiteralPath $Path -File -Recurse -Force -ErrorAction Stop |
        Sort-Object FullName |
        ForEach-Object {
            $_.FullName.Substring($prefix).Replace('\','/') + ':' +
                (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256 -ErrorAction Stop).Hash
        })
    return ($rows -join [Environment]::NewLine)
}

function Format-Names([string[]]$Names) {
    if (-not $Names -or $Names.Count -eq 0) { return '' }
    $shown = @($Names | Select-Object -First 3)
    $text = $shown -join ', '
    if ($Names.Count -gt $shown.Count) {
        $text += " and $($Names.Count - $shown.Count) more"
    }
    return $text
}

function Get-LoaderStatus([string]$Path, [string]$TemplatePath, [string]$HostName) {
    try {
        $issue = Get-ReparseIssue $Path
        if ($issue) { return [pscustomobject]@{ Status='BLOCKED'; Detail=$issue } }
        if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) {
            return [pscustomobject]@{ Status='MISSING'; Detail='The user-level loader file was not found. Run the installer for this host.' }
        }
        $startMarker = '<!-- DEVBRAIN-BOOTSTRAP:START -->'
        $endMarker = '<!-- DEVBRAIN-BOOTSTRAP:END -->'
        $text = [IO.File]::ReadAllText($Path)
        $starts = [regex]::Matches($text, [regex]::Escape($startMarker))
        $ends = [regex]::Matches($text, [regex]::Escape($endMarker))
        if ($starts.Count -eq 0 -and $ends.Count -eq 0) {
            return [pscustomobject]@{ Status='MISSING'; Detail='No DevBrain managed loader block was found. Run the installer for this host.' }
        }
        if ($starts.Count -ne 1 -or $ends.Count -ne 1 -or $ends[0].Index -lt $starts[0].Index) {
            return [pscustomobject]@{ Status='MALFORMED'; Detail='Managed loader markers are missing, duplicated, or out of order. Review the loader before updating.' }
        }
        $template = [IO.File]::ReadAllText($TemplatePath).Replace(
            '<DEVBRAIN_ROOT>',
            $resolvedRoot.Replace('\','/')
        ).TrimEnd([char]13, [char]10)
        $blockEnd = $ends[0].Index + $endMarker.Length
        $actual = $text.Substring($starts[0].Index, $blockEnd - $starts[0].Index)
        if ($actual -cne $template) {
            return [pscustomobject]@{ Status='DRIFTED'; Detail='The managed loader block differs from this checkout. Review it, then use the updater if this is the intended source.' }
        }
        return [pscustomobject]@{ Status='PASS'; Detail='The managed loader block matches this checkout; text outside the block was not evaluated.' }
    } catch {
        return [pscustomobject]@{ Status='BLOCKED'; Detail='The loader could not be inspected safely. Check access and linked paths.' }
    }
}

function Get-InstalledSkillStatus([string]$TargetRoot, [string[]]$Names, [string]$HostName) {
    $missing = [Collections.Generic.List[string]]::new()
    $drifted = [Collections.Generic.List[string]]::new()
    $blocked = [Collections.Generic.List[string]]::new()
    try {
        $rootIssue = Get-ReparseIssue $TargetRoot
        if ($rootIssue) {
            return [pscustomobject]@{ Status='BLOCKED'; Detail=$rootIssue }
        }
        foreach ($name in $Names) {
            $target = Join-Path $TargetRoot $name
            $issue = Get-ReparseIssue $target -Tree
            if ($issue) {
                $blocked.Add($name) | Out-Null
                continue
            }
            if (-not (Test-Path -LiteralPath $target -PathType Container) -or
                -not (Test-Path -LiteralPath (Join-Path $target 'SKILL.md') -PathType Leaf)) {
                $missing.Add($name) | Out-Null
                continue
            }
            $targetSignature = Get-TreeSignature $target
            if ($sourceSignatures[$name] -cne $targetSignature) {
                $drifted.Add($name) | Out-Null
            }
        }
    } catch {
        return [pscustomobject]@{ Status='BLOCKED'; Detail='The managed skill folders could not be inspected safely. Check access and linked paths.' }
    }
    if ($blocked.Count -gt 0) {
        return [pscustomobject]@{ Status='BLOCKED'; Detail="Could not safely inspect: $(Format-Names $blocked.ToArray())." }
    }
    if ($missing.Count -gt 0) {
        return [pscustomobject]@{ Status='MISSING'; Detail="$($missing.Count) of $($Names.Count) managed skill folders are missing: $(Format-Names $missing.ToArray())." }
    }
    if ($drifted.Count -gt 0) {
        return [pscustomobject]@{ Status='DRIFTED'; Detail="$($drifted.Count) managed skill folders differ from source: $(Format-Names $drifted.ToArray())." }
    }
    return [pscustomobject]@{ Status='PASS'; Detail="$($Names.Count) managed skill folders match source file hashes." }
}

function Test-AnyManagedSkill([string]$Root, [string[]]$Names) {
    $issue = Get-ReparseIssue $Root
    if ($issue) { return [pscustomobject]@{ Safe=$false; Found=$false; Names=@(); Detail=$issue } }
    $foundNames = [Collections.Generic.List[string]]::new()
    foreach ($name in $Names) {
        $candidate = Join-Path $Root $name
        if (Test-Path -LiteralPath $candidate) {
            $candidateIssue = Get-ReparseIssue $candidate
            if ($candidateIssue) { return [pscustomobject]@{ Safe=$false; Found=$false; Names=@(); Detail=$candidateIssue } }
            $foundNames.Add($name) | Out-Null
        }
    }
    return [pscustomobject]@{ Safe=$true; Found=($foundNames.Count -gt 0); Names=@($foundNames.ToArray()); Detail='' }
}

try {
    $requestedRootIssue = Get-ReparseIssue $requestedRoot
    if ($requestedRootIssue) { throw 'Source root is unsafe.' }
    if (-not (Test-Path -LiteralPath $requestedRoot -PathType Container)) {
        throw 'Source root is missing.'
    }
    $resolvedRoot = (Resolve-Path -LiteralPath $requestedRoot).Path
} catch {
    throw 'The DevBrain source root could not be inspected safely; no files were changed.'
}

try {
    $manifestPath = Join-Path $resolvedRoot 'devbrain.yaml'
    $readerPath = Join-Path $resolvedRoot 'install/read-skill-inventory.ps1'
    $skillsRoot = Join-Path $resolvedRoot 'skills'
    foreach ($path in @($manifestPath, $readerPath, $skillsRoot)) {
        $issue = Get-ReparseIssue $path
        if ($issue) { throw 'A source path is linked; inspection stopped.' }
    }
    if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf) -or
        -not (Test-Path -LiteralPath $readerPath -PathType Leaf) -or
        -not (Test-Path -LiteralPath $skillsRoot -PathType Container)) {
        throw 'A required source inventory file or folder is missing.'
    }
    $manifestText = [IO.File]::ReadAllText($manifestPath)
    if ($manifestText -match '(?m)^version:[ \t]*([0-9]+\.[0-9]+\.[0-9]+)[ \t]*$') {
        $packageVersion = $Matches[1]
    }
    $names = @(& $readerPath -Manifest $manifestPath)
    $names = @($names | Sort-Object -Unique)
    if ($names.Count -eq 0) { throw 'The source manifest contains no managed skills.' }
    foreach ($name in $names) {
        $source = Join-Path $skillsRoot $name
        $issue = Get-ReparseIssue $source -Tree
        if ($issue) { throw 'A managed source skill is linked; inspection stopped.' }
        if (-not (Test-Path -LiteralPath (Join-Path $source 'SKILL.md') -PathType Leaf)) {
            throw 'A manifest skill has no source SKILL.md file.'
        }
        $sourceSignatures[$name] = Get-TreeSignature $source
    }
    $sourceNames = @(Get-ChildItem -LiteralPath $skillsRoot -Directory -Force |
        Select-Object -ExpandProperty Name |
        Sort-Object -Unique)
    $missingSource = @($names | Where-Object { $_ -notin $sourceNames })
    $extraSource = @($sourceNames | Where-Object { $_ -notin $names })
    if ($missingSource.Count -gt 0 -or $extraSource.Count -gt 0) {
        $detail = "Manifest/source skill folders differ. Missing: $(Format-Names $missingSource). Extra: $(Format-Names $extraSource)."
        Add-Check 'Source' 'Manifest and skill folders' 'FAIL' $detail
        throw 'Source inventory mismatch.'
    }
    Add-Check 'Source' 'Manifest and skill folders' 'PASS' "$($names.Count) managed skills have source folders and SKILL.md files."
    $sourceValid = $true
} catch {
    if (-not ($checks | Where-Object { $_.Host -eq 'Source' -and $_.Check -eq 'Manifest and skill folders' })) {
        Add-Check 'Source' 'Manifest and skill folders' 'FAIL' 'The source inventory could not be read safely. Check the manifest, required files, and linked paths.'
    }
}

if ($sourceValid) {
    $selectedHosts = if ($Tool -eq 'Both') { @('Codex','Claude') } else { @($Tool) }
    foreach ($hostName in $selectedHosts) {
        if ($hostName -eq 'Codex') {
            $loaderPath = Join-Path $CodexHome 'AGENTS.md'
            $templatePath = Join-Path $resolvedRoot 'adapters/codex/AGENTS.global.template.md'
            try {
                $templateIssue = Get-ReparseIssue $templatePath
                if ($templateIssue -or -not (Test-Path -LiteralPath $templatePath -PathType Leaf)) {
                    throw 'The Codex template is unavailable.'
                }
                $loader = Get-LoaderStatus $loaderPath $templatePath 'Codex'
                Add-Check 'Codex' 'Managed loader' $loader.Status $loader.Detail
            } catch {
                Add-Check 'Codex' 'Managed loader' 'BLOCKED' 'The Codex loader or template could not be inspected safely.'
            }

            $legacyRoot = Join-Path $CodexHome 'skills'
            if ($codexSkillsWereSpecified) {
                $primaryRoot = [IO.Path]::GetFullPath($CodexSkillsPath)
                $alternateRoot = $null
            } else {
                $legacyProbe = Test-AnyManagedSkill $legacyRoot $names
                $primaryRoot = if ($legacyProbe.Safe -and $legacyProbe.Found) {
                    $legacyRoot
                } else {
                    Join-Path $resolvedHome '.agents/skills'
                }
                $alternateRoot = if ($primaryRoot -eq $legacyRoot) {
                    Join-Path $resolvedHome '.agents/skills'
                } else {
                    $legacyRoot
                }
                if (-not $legacyProbe.Safe) {
                    Add-Check 'Codex' 'Alternate skill location' 'BLOCKED' $legacyProbe.Detail
                }
            }
            $skillResult = Get-InstalledSkillStatus $primaryRoot $names 'Codex'
            Add-Check 'Codex' 'Managed skill files' $skillResult.Status $skillResult.Detail
            if ($alternateRoot) {
                $alternateProbe = Test-AnyManagedSkill $alternateRoot $names
                if (-not $alternateProbe.Safe) {
                    Add-Check 'Codex' 'Alternate skill location' 'BLOCKED' $alternateProbe.Detail
                } elseif ($alternateProbe.Found) {
                    Add-Check 'Codex' 'Alternate skill location' 'DUPLICATE' "Managed skill IDs also exist in the other supported Codex location: $(Format-Names $alternateProbe.Names). No files were changed; review both locations before cleanup."
                } else {
                    Add-Check 'Codex' 'Alternate skill location' 'CLEAR' 'No managed skill IDs were found in the alternate supported location.'
                }
            }
        } else {
            $loaderPath = Join-Path $claudeHome 'CLAUDE.md'
            $templatePath = Join-Path $resolvedRoot 'adapters/claude-code/CLAUDE.global.template.md'
            try {
                $templateIssue = Get-ReparseIssue $templatePath
                if ($templateIssue -or -not (Test-Path -LiteralPath $templatePath -PathType Leaf)) {
                    throw 'The Claude template is unavailable.'
                }
                $loader = Get-LoaderStatus $loaderPath $templatePath 'Claude'
                Add-Check 'Claude' 'Managed loader' $loader.Status $loader.Detail
            } catch {
                Add-Check 'Claude' 'Managed loader' 'BLOCKED' 'The Claude loader or template could not be inspected safely.'
            }
            $claudeSkillRoot = Join-Path $claudeHome 'skills'
            $skillResult = Get-InstalledSkillStatus $claudeSkillRoot $names 'Claude'
            Add-Check 'Claude' 'Managed skill files' $skillResult.Status $skillResult.Detail
        }
    }
} else {
    Add-Check $Tool 'Host installation' 'SKIPPED' 'Host files were not inspected because the source inventory failed.'
}

Add-Check $Tool 'Live host discovery and behavior' 'UNVERIFIED' 'This read-only script cannot prove what a running Codex or Claude session loaded or followed. Check a fresh host session separately.'
$problemStatuses = @('FAIL','MISSING','DRIFTED','MALFORMED','BLOCKED','DUPLICATE')
$overallStatus = if (-not $sourceValid) {
    'SOURCE_INVALID'
} elseif (@($checks | Where-Object { $_.Status -in $problemStatuses }).Count -gt 0) {
    'NEEDS_ATTENTION'
} else {
    'FILES_IN_SYNC'
}
$report = [pscustomobject]@{
    Schema = 'devbrain-doctor'
    SchemaVersion = 1
    PackageVersion = $packageVersion
    Tool = $Tool
    OverallStatus = $overallStatus
    RuntimeDiscovery = 'UNVERIFIED'
    Checks = @($checks.ToArray())
}

switch ($OutputFormat) {
    'Object' { return $report }
    'Json' { $report | ConvertTo-Json -Depth 5; return }
    default {
        Write-Output "DevBrain Doctor (read-only) - source version $packageVersion"
        foreach ($check in $report.Checks) {
            Write-Output ("[{0}] {1} / {2}: {3}" -f $check.Status, $check.Host, $check.Check, $check.Detail)
        }
        Write-Output "File status: $overallStatus"
        Write-Output 'Live host discovery and behavior: UNVERIFIED; check a fresh Codex or Claude session separately.'
        Write-Output 'No files were changed.'
    }
}
