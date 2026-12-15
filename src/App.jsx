import { useEffect, useState } from "react"
import { Routes, Route } from "react-router"
import MainLayout from "./layout/MainLayout.jsx"
import HomePage from "./pages/HomePage.jsx"
import CountryDetails from "./pages/CountryDetails.jsx"
import NotFound from "./pages/NotFound.jsx"

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("theme")
    if (saved === "light" || saved === "dark") return saved
  } catch (error) {
        console.warn("Could not read saved theme:", error)

  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem("theme", theme)
    } catch (error) {
      console.warn("Could not save theme:", error)
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"))

  return (
    <Routes>
      <Route element={<MainLayout theme={theme} toggleTheme={toggleTheme} />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/country/:code" element={<CountryDetails />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
export default App
