export const occasions = [
  { id: 'birthday', title: 'Birthday', date: 'December 14', hour: 'Midnight', unlock: '2026-12-14T06:00:00Z' },
  { id: 'anniversary', title: 'Two years', date: 'December 14', hour: '6 PM', unlock: '2026-12-15T00:00:00Z' },
  { id: 'christmas', title: 'Christmas', date: 'December 25', hour: 'Midnight', unlock: '2026-12-25T06:00:00Z' },
]

export function countdown(unlock, now) {
  const total = Math.max(0, Math.ceil((Date.parse(unlock) - now) / 1000))
  return [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60]
}
