import { useEffect } from "react"
import { useParams, Link ,useLocation} from "react-router"
import countries from "../data/data.json"
import { ArrowLeft } from "lucide-react"

const countriesByCode = new Map(countries.map((c) => [c.alpha3Code, c]))

function CountryDetails() {
  const { code } = useParams()
  const country = countriesByCode.get(code)
  const location = useLocation()
  const backTo = `/${location.state?.from ?? ""}`

  useEffect(() => {
    document.title = country
      ? `${country.name} | Where is the world?`
      : "Country not found | Where is the world?"
  }, [country])

  if (!country) {
    return (
      <section className="country-details">
        <h2 className="text-preset-2">Country not found</h2>
        <Link to="/" className="country-details__back text-preset-4 text-preset-4--light">
          <ArrowLeft className="country-details__back-icon" aria-hidden="true" />
          Back to all countries
        </Link>
      </section>
    )
  }

  const borderCountries = (country.borders ?? [])
    .map((borderCode) => countriesByCode.get(borderCode))
    .filter(Boolean)

  return (
    <section className="country-details">
      <Link to={backTo} className="country-details__back text-preset-4 text-preset-4--light">
        <ArrowLeft className="country-details__back-icon" aria-hidden="true" />
        Back
      </Link>

      <div className="country-details__content">
        <img
          className="country-details__flag"
          src={country.flags.svg}
          alt={`Flag of ${country.name}`}
        ></img>

        <div className="country-details__container">
          <div className="country-details__info">
            <h2 className="country-details__name text-preset-2">{country.name}</h2>

            <div className="country-details__stats">
              <dl className="country-details__stats-primary">
                <div className="country-details__stat">
                  <dt className="country-details__label text-preset-5">Native Name:</dt>
                  <dd className="text-preset-5--light">{country.nativeName}</dd>
                </div>
                <div className="country-details__stat">
                  <dt className="country-details__label text-preset-5">Population:</dt>
                  <dd className="text-preset-5--light">{country.population.toLocaleString()}</dd>
                </div>
                <div className="country-details__stat">
                  <dt className="country-details__label text-preset-5">Region:</dt>
                  <dd className="text-preset-5--light">{country.region}</dd>
                </div>
                <div className="country-details__stat">
                  <dt className="country-details__label text-preset-5">Sub Region:</dt>
                  <dd className="text-preset-5--light">{country.subregion ?? "—"}</dd>
                </div>
                <div className="country-details__stat">
                  <dt className="country-details__label text-preset-5">Capital:</dt>
                  <dd className="text-preset-5--light">{country.capital ?? "—"}</dd>
                </div>
              </dl>
              <dl className="country-details__stats-secondary">
                <div className="country-details__stat">
                  <dt className="country-details__label text-preset-5">Top Level Domain:</dt>
                  <dd className="text-preset-5--light">
                    {country.topLevelDomain?.join(", ") ?? "—"}
                  </dd>
                </div>
                <div className="country-details__stat">
                  <dt className="country-details__label text-preset-5">Currencies:</dt>
                  <dd className="text-preset-5--light">
                    {country.currencies?.map((c) => c.name).join(", ") ?? "—"}
                  </dd>
                </div>
                <div className="country-details__stat">
                  <dt className="country-details__label text-preset-5">Languages:</dt>
                  <dd className="text-preset-5--light">
                    {country.languages?.map((l) => l.name).join(", ") ?? "—"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {borderCountries.length > 0 && (
            <div className="country-details__borders">
              <h3 className="country-details__borders-title text-preset-4">Border Countries:</h3>
              <ul className="country-details__borders-list">
                {borderCountries.map((b) => (
                  <li key={b.alpha3Code}>
                    <Link
                      className="country-details__borders-item text-preset-6 text-preset-6--light text-preset-6--fluid-2"
                      to={`/country/${b.alpha3Code}`}
                      state={location.state}
                    >
                      {b.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
export default CountryDetails
