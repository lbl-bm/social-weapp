export interface TagItem {
  id: string
  name: string
  category: string
}

export interface SelectedTag {
  id: string
  weight: number
}

export function validateWeight(weight: number): string | undefined {
  if (!Number.isFinite(weight)) {
    return '权重值不合法'
  }
  if (weight < 0 || weight > 100) {
    return '权重范围为0-100'
  }
  return undefined
}

export function toSelectedArray(selectedMap: Record<string, number>): SelectedTag[] {
  return Object.entries(selectedMap).map(([id, weight]) => ({ id, weight }))
}