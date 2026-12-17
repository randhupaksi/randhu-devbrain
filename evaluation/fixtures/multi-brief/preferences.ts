export type Preferences = { compactLabels: boolean };

// Apply compcat label preference at display time.
export function displayLabel(label: string, preferences: Preferences): string {
  return preferences.compactLabels ? label.trim() : label;
}
