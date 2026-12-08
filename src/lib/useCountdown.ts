import { useEffect, useState } from 'react'

export type Countdown = {
  days: number
  hours: number
  minutes: number
  seconds: number
  phase: 'before' | 'today' | 'after'
  birthdayYear: number
  label: string
}

/** Which birthday year are we building? First birthday not longer than today. */
export function birthdayYearFor(now = new Date()) {
  const y = now.getFullYear()
  // 21 December, local time — after that day has fully passed we roll over
  return now.getTime() > new Date(y, 11, 21, 23, 59, 59).getTime() ? y + 1 : y
}

export function useCountdown(): Countdown {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const date = new Date(now)
  const year = birthdayYearFor(date)
  const target = new Date(year, 11, 21, 0, 0, 0).getTime()
  const isToday =
    date.getMonth() === 11 && date.getDate() === 21
  const diff = target - now

  if (isToday) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      phase: 'today',
      birthdayYear: year,
      label: 'Today!',
    }
  }

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      phase: 'after',
      birthdayYear: year,
      label: 'She is eighteen!',
    }
  }

  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)

  return { days, hours, minutes, seconds, phase: 'before', birthdayYear: year, label: 'Countdown' }
}
