import { useState, useRef, useEffect, useId } from "react"

const REGIONS = [
  { value: "All", label: "All regions" },
  { value: "Africa", label: "Africa" },
  { value: "Americas", label: "Americas" },
  { value: "Asia", label: "Asia" },
  { value: "Europe", label: "Europe" },
  { value: "Oceania", label: "Oceania" },
]

function RegionFilter({ region, setRegion }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const buttonRef = useRef(null)
  const listId = useId()
  const listRef = useRef(null)

  // close when clicking outside
  useEffect(() => {
    if (!open) return
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener("pointerdown", handleClick)
    return () => document.removeEventListener("pointerdown", handleClick)
  }, [open])

  useEffect(() => {
    if (!open) return
    const items = listRef.current?.querySelectorAll("button")
    if (!items?.length) return
    const selected = listRef.current.querySelector(".is-active")
    ;(selected ?? items[0]).focus()
  }, [open])

  const handleSelect = (value) => {
    setRegion(value)
    setOpen(false)
    buttonRef.current?.focus()
  }

  // Escape closes the list and returns focus to the button
  const handleKeyDown = (e) => {
    if (e.key === "Escape" && open) {
      setOpen(false)
      buttonRef.current?.focus()
      return
    }

    // arrow keys on the toggle button open the list
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault() // stops the page from scrolling
      setOpen(true)
      return
    }

    if (!open) return

    const items = [...listRef.current.querySelectorAll("button")]
    const index = items.indexOf(document.activeElement)

    if (e.key === "ArrowDown") {
      e.preventDefault()
      items[(index + 1) % items.length].focus()
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      items[(index - 1 + items.length) % items.length].focus()
    } else if (e.key === "Home") {
      e.preventDefault()
      items[0].focus()
    } else if (e.key === "End") {
      e.preventDefault()
      items[items.length - 1].focus()
    }
  }

  // Tabbing out of the component closes the list
  const handleBlur = (e) => {
    if (!ref.current?.contains(e.relatedTarget)) setOpen(false)
  }

  const isFiltered = region !== "All"
  return (
    <div
      className="region-filter text-preset-6 text-preset-6--regular text-preset-6--fluid-2"
      role="presentation"
      ref={ref}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        className="region-filter__button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={isFiltered ? `Filter by Region: ${region}` : "Filter by Region"}
      >
        <span>{isFiltered ? region : "Filter by Region"}</span>
        <svg
          className={`region-filter__chevron ${open ? "is-open" : ""}`}
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M1 1.5l5 5 5-5" />
        </svg>
      </button>

      {open && (
        <ul id={listId} ref={listRef} className="region-filter__list">
          {REGIONS.map(({ value, label }) => (
            <li key={value}>
              <button
                type="button"
                className={`region-filter__item ${region === value ? "is-active" : ""}`}
                aria-pressed={region === value}
                onClick={() => handleSelect(value)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default RegionFilter
