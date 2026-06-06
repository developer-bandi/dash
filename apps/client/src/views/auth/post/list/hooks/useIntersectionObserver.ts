import { useEffect, useRef } from 'react'

interface UseIntersectionObserverParams {
  enabled: boolean
  onIntersect: () => void
  rootMargin?: string
}

const useIntersectionObserver = ({
  enabled,
  onIntersect,
  rootMargin = '0px 0px 200px 0px',
}: UseIntersectionObserverParams) => {
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !enabled) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) onIntersect()
      },
      { rootMargin },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [enabled, onIntersect, rootMargin])

  return sentinelRef
}

export default useIntersectionObserver
