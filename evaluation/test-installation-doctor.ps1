[CmdletBinding()]
param([string]$DevBrainRoot)

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
if (-not $DevBrainRoot) { $DevBrainRoot = Split-Path -Parent $PSScriptRoot }
$root = (Resolve-Path -LiteralPath $DevBrainRoot).Path
$testRoot = Join-Path $root ('local/installation-doctor-tests-' + [guid]::NewGuid().ToString('N'))
$fakeHome = Join-Path $testRoot 'Simulated User'
$installer = Join-Path $root 'install/install-bootstrap.ps1'
$updater = Join-Path $root 'install/update-bootstrap.ps1'
$doctor = Join-Path $root 'install/verify-installation.ps1'
$script:checks = 0

New-Item -ItemType Directory -Path $testRoot -Force | Out-Null

function Assert([bool]$Condition, [string]$Message) {
    if (-not $Condition) { throw "FAIL: $Message" }
    $script:checks++
}

function Snapshot([string]$Path) {
    if (-not (Test-Path -LiteralPath $Path)) { return '<absent>' }
    $prefix = [IO.Path]::GetFullPath($Path).TrimEnd('\','/')
    return (@(Get-ChildItem -LiteralPath $Path -Recurse -Force | Sort-Object FullName | ForEach-Object {
        $relative = $_.FullName.Substring($prefix.Length).Replace('\','/')
        if ($_.PSIsContainer) { "D:$relative" }
        else { "F:$relative=$((Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash)" }
    }) -join "`n")
}

function Get-Report([string]$SelectedTool = 'Both') {
    return (& $doctor -DevBrainRoot $root -UserHome $fakeHome -Tool $SelectedTool -OutputFormat Object)
}

function Get-Check([object]$Report, [string]$HostName, [string]$Name) {
    return @($Report.Checks | Where-Object { $_.Host -eq $HostName -and $_.Check -eq $Name })[0]
}

function Install-Fixture {
    $null = & $installer -UserHome $fakeHome -Tool Both 6>$null
}

Install-Fixture
$codexLoader = Join-Path $fakeHome '.codex/AGENTS.md'
$claudeLoader = Join-Path $fakeHome '.claude/CLAUDE.md'
$originalCodexLoader = [IO.File]::ReadAllText($codexLoader)
$originalClaudeLoader = [IO.File]::ReadAllText($claudeLoader)

$before = Snapshot $fakeHome
$report = Get-Report
$after = Snapshot $fakeHome
Assert ($before -ceq $after) 'Doctor inspection must not modify any simulated host files'
Assert ($report.OverallStatus -eq 'FILES_IN_SYNC') 'Fresh simulated Codex and Claude installation is in sync'
Assert ((Get-Check $report 'Codex' 'Managed skill files').Status -eq 'PASS') 'Codex managed skills match source hashes'
Assert ((Get-Check $report 'Claude' 'Managed skill files').Status -eq 'PASS') 'Claude managed skills match source hashes'
Assert ($report.RuntimeDiscovery -eq 'UNVERIFIED') 'Live host discovery remains explicitly unverified'
Assert ((ConvertTo-Json $report -Depth 5).IndexOf($fakeHome, [StringComparison]::OrdinalIgnoreCase) -lt 0) 'Structured report does not expose profile paths'
$json = (& $doctor -DevBrainRoot $root -UserHome $fakeHome -Tool Both -OutputFormat Json | ConvertFrom-Json)
Assert ($json.Schema -eq 'devbrain-doctor' -and $json.OverallStatus -eq 'FILES_IN_SYNC') 'JSON output is versioned and parseable'
$text = @(& $doctor -DevBrainRoot $root -UserHome $fakeHome -Tool Both)
$textOutput = $text -join "`n"
Assert ($textOutput.Contains('File status: FILES_IN_SYNC') -and $textOutput.Contains('No files were changed.')) 'Human output summarizes status and read-only behavior'
Assert ($textOutput.IndexOf($fakeHome, [StringComparison]::OrdinalIgnoreCase) -lt 0) 'Human output does not expose profile paths'

# User-owned text outside DevBrain markers must not affect loader integrity.
[IO.File]::WriteAllText($codexLoader, "# Personal Codex notes`r`n" + $originalCodexLoader + "`r`n# End of personal notes`r`n")
$report = Get-Report 'Codex'
Assert ($report.OverallStatus -eq 'FILES_IN_SYNC') 'Personal loader text outside managed markers is ignored'
Assert ((Get-Check $report 'Codex' 'Managed loader').Status -eq 'PASS') 'Managed loader block remains in sync'

# A one-file edit must be detected as payload drift, then restored by the fixture updater.
$changedSkill = Join-Path $fakeHome '.agents/skills/humanize/SKILL.md'
[IO.File]::AppendAllText($changedSkill, "`nSynthetic doctor drift marker.`n")
$report = Get-Report 'Codex'
Assert ((Get-Check $report 'Codex' 'Managed skill files').Status -eq 'DRIFTED') 'Changed managed skill payload is detected'
$null = & $updater -UserHome $fakeHome -Tool Codex 6>$null
$report = Get-Report 'Codex'
Assert ((Get-Check $report 'Codex' 'Managed skill files').Status -eq 'PASS') 'Updater restores the managed payload for continued checks'

# Missing and malformed loader/payload states must be named without repairing them.
$missingSkill = Join-Path $fakeHome '.agents/skills/creative-ui-ux'
Move-Item -LiteralPath $missingSkill -Destination (Join-Path $testRoot 'creative-ui-ux-held')
$report = Get-Report 'Codex'
Assert ((Get-Check $report 'Codex' 'Managed skill files').Status -eq 'MISSING') 'Missing managed skill folder is detected'
Move-Item -LiteralPath (Join-Path $testRoot 'creative-ui-ux-held') -Destination $missingSkill

[IO.File]::WriteAllText($codexLoader, '<!-- DEVBRAIN-BOOTSTRAP:START -->' + "`n" + '<!-- DEVBRAIN-BOOTSTRAP:START -->')
$report = Get-Report 'Codex'
Assert ((Get-Check $report 'Codex' 'Managed loader').Status -eq 'MALFORMED') 'Duplicate or unbalanced loader markers are reported'
[IO.File]::WriteAllText($codexLoader, $originalCodexLoader)

# A legacy Codex copy is reported for review and is never removed by Doctor.
$legacySkill = Join-Path $fakeHome '.codex/skills/humanize'
New-Item -ItemType Directory -Path $legacySkill -Force | Out-Null
[IO.File]::WriteAllText((Join-Path $legacySkill 'SKILL.md'), 'synthetic duplicate marker')
$before = Snapshot $fakeHome
$report = Get-Report 'Codex'
$after = Snapshot $fakeHome
Assert ($before -ceq $after) 'Duplicate detection remains read-only'
Assert ((Get-Check $report 'Codex' 'Alternate skill location').Status -eq 'DUPLICATE') 'Legacy and current Codex skill locations are detected'
Assert ((Test-Path -LiteralPath (Join-Path $legacySkill 'SKILL.md')) -and (Test-Path -LiteralPath $changedSkill)) 'Doctor does not delete either duplicate copy'

Write-Output "PASS: $script:checks DevBrain Doctor assertions. All writes were inside local/installation-doctor-tests-* ."
Write-Output 'Synthetic fixtures are retained for inspection; no real Codex or Claude profile was accessed.'
