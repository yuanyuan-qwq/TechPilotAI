import { useEffect, useRef, useState } from 'react'

type StatCounterProps = {
  label: string
  target: number
}

const animationDuration = 700
const frameInterval = 35

export function StatCounter({ label, target }: StatCounterProps) {
  const [value, setValue] = useState(0)
  const elementRef = useRef<HTMLElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    let timer: ReturnType<typeof setInterval> | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return

        hasAnimated.current = true
        observer.disconnect()

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setValue(target)
          return
        }

        const startedAt = Date.now()
        timer = setInterval(() => {
          const progress = Math.min((Date.now() - startedAt) / animationDuration, 1)
          setValue(Math.round(target * progress))
          if (progress === 1 && timer) clearInterval(timer)
        }, frameInterval)
      },
      { threshold: 0.25 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      if (timer) clearInterval(timer)
    }
  }, [target])

  return (
    <article className="stat" ref={elementRef}>
      <span className="sr-only">{target} {label}</span>
      <strong className="stat-value" aria-hidden="true">{value}</strong>
      <span className="stat-label" aria-hidden="true">{label}</span>
    </article>
  )
}
