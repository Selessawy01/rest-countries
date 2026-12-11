import SearchBar from "../components/SearchBar"
import RegionFilter from "../components/RegionFilter"
import CountryList from "../components/CountryList"
import countries from "../data/data.json"
import { useState,useEffect } from "react"

function HomePage() {
  
    const [region, setRegion] = useState("All")
    const [search, setSearch] = useState("")
    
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
        <div className="home__controls">
            <SearchBar search= {search} setSearch = {setSearch} />
            <RegionFilter region = {region} setRegion= {setRegion}/>
        </div>

        <p className="visually-hidden" role="status">
            {count} {count === 1 ? "country" : "countries"} found
        </p>

        {count >0 ? (      
          <CountryList countries ={filteredCountries} />
        ) : (
          <p className="home__empty text-preset-4">
            No countries match your search. Try a different name or region.
          </p> 
        )
       }
    </section>
    )
}
export default HomePage