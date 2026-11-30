import { useEffect, useRef } from "react"
import { mountEngraving } from "@/lib/engraving"

/** The engraved lines behind the page. Decorative, drawn in the browser only. */
export function Engraving() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (host.current) return mountEngraving(host.current)
  }, [])

  return <div className="field" ref={host} aria-hidden="true" />
}
