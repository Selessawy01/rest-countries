import { useEffect } from "react"
import { useSearchParams } from "react-router"
import SearchBar from "../components/SearchBar"
import RegionFilter from "../components/RegionFilter"
import CountryList from "../components/CountryList"
import countries from "../data/data.json"

const VALID_REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"]

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const search = searchParams.get("search") ?? ""
  const regionParam = searchParams.get("region")
  const region = VALID_REGIONS.includes(regionParam) ? regionParam : "All"

  // set or remove one param, keeping the others
  const updateParam = (key, value, emptyValue) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value === emptyValue) next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: true },
    )
  }

  const setSearch = (value) => updateParam("search", value, "")
  const setRegion = (value) => updateParam("region", value, "All")

  useEffect(() => {
    document.title = "Where is the world?"
  }, [])

  const filteredCountries = countries.filter((country) => {
    const matchesRegion = region === "All" || country.region === region
    const matchesSearch = country.name.toLowerCase().includes(search.toLowerCase())
    return matchesRegion && matchesSearch
  })

  const count = filteredCountries.length

  return (
    <section className="home" aria-labelledby="home-title">
      <h2 id="home-title" className="visually-hidden">
        Countries
      </h2>

      <div className="home__controls">
        <SearchBar search={search} setSearch={setSearch} />
        <RegionFilter region={region} setRegion={setRegion} />
      </div>

      <p className="visually-hidden" role="status">
        {count} {count === 1 ? "country" : "countries"} found
      </p>

      {count > 0 ? (
        <CountryList countries={filteredCountries} />
      ) : (
        <p className="home__empty text-preset-4">
          No countries match your search. Try a different name or region.
        </p>
      )}
    </section>
  )
}

export default HomePage