import {useId} from "react"
import {Search} from "lucide-react"


function SearchBar({search,setSearch}) {
    const inputId = useId()

return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()} > 
        
        <div className="search__field">
            <Search
                className="search__icon"
                size={18}
                strokeWidth={2}
                aria-hidden="true"
            />
            <label htmlFor={inputId} className="visually-hidden">
                Search for a country
            </label>
            <input
                id={inputId}
                className="search__input text-preset-6 text-preset-6--regular text-preset-6--fluid-2  "
                type="search"
                value = {search}
                placeholder="Search for a country..."
                onChange={(e)=> setSearch(e.target.value)}
                aria-label="Search for a country"
                autoComplete="off"
            />
        </div>
    </form>

  )
}

export default SearchBar