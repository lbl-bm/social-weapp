type Unit = 'day' | 'month'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function create(date: Date) {
  return {
    add(n: number, unit: Unit) {
      const d = new Date(date)
      if (unit === 'day') d.setDate(d.getDate() + n)
      if (unit === 'month') d.setMonth(d.getMonth() + n)
      return create(d)
    },
    startOf(unit: 'month') {
      const d = new Date(date)
      if (unit === 'month') d.setDate(1)
      return create(d)
    },
    format(fmt: string) {
      const Y = date.getFullYear()
      const M = date.getMonth() + 1
      const D = date.getDate()
      return fmt
        .replace('YYYY', String(Y))
        .replace('MM', pad(M))
        .replace('DD', pad(D))
        .replace('M', String(M))
        .replace('D', String(D))
    },
    date() {
      return date.getDate()
    }
  }
}

export default function dayjs(input?: string | Date) {
  const d = typeof input === 'string' ? new Date(input) : input ? new Date(input) : new Date()
  return create(d)
}

