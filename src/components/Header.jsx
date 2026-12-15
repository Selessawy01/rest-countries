import { Moon, Sun } from "lucide-react"

function Header({ theme, toggleTheme }) {
  const Icon = theme === "light" ? Moon : Sun
  return (
    <header className="header">
      <div className="header__inner">
        <h1 className="header__title text-preset-2 text-preset-2--fluid">Where is the world?</h1>
        <button
          className="header__toggle text-preset-6 text-preset-6--fluid"
          type="button"
          onClick={toggleTheme}
        >
          <Icon className="header__icon" size={10} strokeWidth={1} aria-hidden="true" />
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </header>
  )
}

export default Header
