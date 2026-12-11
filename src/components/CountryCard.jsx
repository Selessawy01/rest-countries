import {Link} from "react-router"

function CountryCard({country}){
    return (
      <article className="country-card" key ={country.alpha3Code}>
        
            <img  className="country-card__flag" 
                  src={country.flags.svg} 
                  alt=""
                  loading="lazy"/>
            <div className="country-card__body">
                <h2 className="country-card__name text-preset-3">
                    <Link className="country-card__link" to={`/country/${country.alpha3Code}`}>
                        {country.name}
                    </Link>
                </h2>
                <dl className="country-card__stats">
                    <div className="country-card__stat">
                        <dt className="country-card__label text-preset-5">Population:</dt>
                        <dd className="text-preset-5 text-preset-5--light">
                            {country.population.toLocaleString()}
                        </dd>
                    </div>
                    <div className="country-card__stat">
                        <dt className="country-card__label text-preset-5">Region:</dt>
                        <dd className="text-preset-5 text-preset-5--light">{country.region}</dd>
                    </div>
                    <div className="country-card__stat">
                        <dt className="country-card__label text-preset-5">Capital:</dt>
                        <dd className="text-preset-5 text-preset-5--light">{country.capital ?? "—"}</dd>
                    </div>
                </dl>
             </div>
         </article>
     
    )
}
export default CountryCard