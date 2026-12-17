import { useEffect, useRef } from "react"
import { Outlet, useLocation } from "react-router"
import Header from "../components/Header"

function MainLayout({ theme, toggleTheme }) {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const prevPathname = useRef(pathname)

  // after navigating, move focus to <main> (but not on first load)
  useEffect(() => {
  if (prevPathname.current === pathname) return
  prevPathname.current = pathname

  const heading = mainRef.current?.querySelector("h2")
  if (heading) {
    heading.setAttribute("tabindex", "-1")
    heading.focus({ preventScroll: true })
  } else {
    mainRef.current?.focus({ preventScroll: true })
  }
  window.scrollTo(0, 0)
}, [pathname])

  const skipToContent = (e) => {
    e.preventDefault()
    mainRef.current?.focus()
    mainRef.current?.scrollIntoView()
  }

  return (
    <div className="layout">
      <a className="skip-link text-preset-6" href="#main" onClick={skipToContent}>
        Skip to content
      </a>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main id="main" ref={mainRef} tabIndex={-1} className="layout__content">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
