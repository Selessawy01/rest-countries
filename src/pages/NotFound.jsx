import { Link } from "react-router"
import { ArrowLeft } from "lucide-react"
import { useEffect } from "react"

function NotFound() {
  useEffect(() => {
    document.title = "Page not found | Where is the world?"
  }, [])
  return (
    <section className="country-details">
      <h2 className="text-preset-2">Page not found</h2>
      <p className="text-preset-4 text-preset-4--light">
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="country-details__back text-preset-4 text-preset-4--light">
        <ArrowLeft className="country-details__back-icon" aria-hidden="true" />
        Home
      </Link>
    </section>
  )
}

export default NotFound
