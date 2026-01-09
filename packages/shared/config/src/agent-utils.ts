export function getAgentSolidColor(colorClass: string) {
  if (!colorClass) return 'bg-primary'
  // Remove opacity if present (e.g., bg-primary/20 -> bg-primary)
  return colorClass.split('/')[0]
}
