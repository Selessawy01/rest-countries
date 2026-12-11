import CountryCard from "./CountryCard"

function CountryList({countries}){
    return (
        <ul className="country-list">
         {countries.map((country)=> (
          <li className="country-list__item" key={country.alpha3Code}>
            <CountryCard country = {country} />
          </li>
        ) )}
        </ul>
    )
}
export default CountryList