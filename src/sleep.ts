/** Minutes between two date-time strings, e.g. "2026-12-29T23:00" */
export function sleepMinutes(bed: string, wake: string): number {
  return Math.round((new Date(wake).getTime() - new Date(bed).getTime()) / 60000)
}

export function formatDuration(minutes: number): string {
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`
}