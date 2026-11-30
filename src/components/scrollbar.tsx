import { useEffect, useRef } from "react"

const MIN_THUMB = 56 // px

/**
 * Scrollbar over the engraved lines. index.css shows it, and hides the native
 * one, only with a mouse and with scripts. Wheel and keyboard stay native.
 */
export function Scrollbar() {
  const track = useRef<HTMLDivElement>(null)
  const thumb = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = track.current
    const grip = thumb.current
    if (!bar || !grip) return
    const page = document.documentElement

    const measure = () => {
      const view = page.clientHeight
      const length = bar.clientHeight
      const range = page.scrollHeight - view
      const size = Math.max(MIN_THUMB, (length * view) / page.scrollHeight)
      return { range, size, room: length - size }
    }

    const update = () => {
      bar.hidden = page.scrollHeight <= page.clientHeight
      if (bar.hidden) return
      const { range, size, room } = measure()
      // Safari scrolls past the ends.
      const progress = Math.min(1, Math.max(0, window.scrollY / range))
      grip.style.height = `${size}px`
      grip.style.transform = `translateY(${progress * room}px)`
    }

    let offset = 0
    const follow = (event: PointerEvent) => {
      const { range, room } = measure()
      const y = event.clientY - bar.getBoundingClientRect().top - offset
      const top = room > 0 ? (y / room) * range : 0
      window.scrollTo({ top, behavior: "instant" })
    }
    const release = () => {
      bar.classList.remove("held")
      bar.removeEventListener("pointermove", follow)
    }
    const press = (event: PointerEvent) => {
      if (event.button !== 0) return
      event.preventDefault() // no text selection
      const { top, bottom, height } = grip.getBoundingClientRect()
      const onGrip = event.clientY >= top && event.clientY <= bottom
      offset = onGrip ? event.clientY - top : height / 2
      bar.setPointerCapture(event.pointerId)
      bar.classList.add("held")
      bar.addEventListener("pointermove", follow)
      if (!onGrip) follow(event)
    }

    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    bar.addEventListener("pointerdown", press)
    bar.addEventListener("lostpointercapture", release)
    update()

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      bar.removeEventListener("pointerdown", press)
      bar.removeEventListener("lostpointercapture", release)
      release()
    }
  }, [])

  return (
    <div className="scrollbar" ref={track} aria-hidden="true" hidden>
      <div ref={thumb} />
    </div>
  )
}
