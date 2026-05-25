import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import RecipeList from './components/RecipeList'
import RecipeDetail from './components/RecipeDetail'
import './App.css'

function App() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedMeal, setSelectedMeal] = useState(null)
  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('favourites')
    return saved ? JSON.parse(saved) : []
  })
  const [view, setView] = useState('search') // 'search' or 'favourites'

  /* save favourites to localStorage whenever they change */
  useEffect(() => {
    localStorage.setItem('favourites', JSON.stringify(favourites))
  }, [favourites])

  async function handleSearch(query) {
    setLoading(true)
    setError(null)
    setRecipes([])
    setSelectedMeal(null)
    setView('search')

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      )
      const data = await response.json()

      if (data.meals === null) {
        setError('No recipes found. Try a different ingredient or dish.')
      } else {
        setRecipes(data.meals)
      }

    } catch {
      setError('Something went wrong. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleSelect(meal) {
    setSelectedMeal(meal)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleBack() {
    setSelectedMeal(null)
  }

  function toggleFavourite(meal) {
    setFavourites(prev => {
      const exists = prev.find(f => f.idMeal === meal.idMeal)
      if (exists) {
        return prev.filter(f => f.idMeal !== meal.idMeal)
      } else {
        return [...prev, meal]
      }
    })
  }

  function isFavourite(meal) {
    return favourites.some(f => f.idMeal === meal.idMeal)
  }

  return (
    <div className="app">

      {/* header */}
      <header className="header">
        <h1>🍽️ Recipe Finder</h1>
        <button
          className={`fav-tab ${view === 'favourites' ? 'active' : ''}`}
          onClick={() => {
            setView(view === 'favourites' ? 'search' : 'favourites')
            setSelectedMeal(null)
          }}
        >
          ♥ Favourites ({favourites.length})
        </button>
      </header>

      {view === 'search' && (
        <>
          <SearchBar onSearch={handleSearch} />
          {loading && <p className="status-msg">Searching for recipes...</p>}
          {error && <p className="status-msg error">{error}</p>}
        </>
      )}

      {selectedMeal ? (
        <RecipeDetail
          meal={selectedMeal}
          onBack={handleBack}
          onToggleFavourite={toggleFavourite}
          isFavourite={isFavourite(selectedMeal)}
        />
      ) : view === 'favourites' ? (
        <div>
          <h2 className="section-title">Your Favourites</h2>
          {favourites.length === 0 ? (
            <p className="status-msg">
              No favourites yet — heart a recipe to save it here.
            </p>
          ) : (
            <RecipeList
              recipes={favourites}
              onSelect={handleSelect}
              onToggleFavourite={toggleFavourite}
              isFavourite={isFavourite}
            />
          )}
        </div>
      ) : (
        recipes.length > 0 && (
          <RecipeList
            recipes={recipes}
            onSelect={handleSelect}
            onToggleFavourite={toggleFavourite}
            isFavourite={isFavourite}
          />
        )
      )}

      {/* empty state */}
      {!loading && !error && recipes.length === 0 &&
       !selectedMeal && view === 'search' && (
        <div className="empty-state">
          <p>👩‍🍳</p>
          <h2>What are we cooking today?</h2>
          <p>Search for any dish or ingredient to get started.</p>
        </div>
      )}

    </div>
  )
}

export default App