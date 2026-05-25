function RecipeCard({ meal, onSelect, onToggleFavourite, isFavourite }) {
  return (
    <div className="recipe-card">
      <div className="card-img-wrapper" onClick={() => onSelect(meal)}>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
      </div>
      <div className="recipe-card-info">
        <div className="card-top">
          <h3 onClick={() => onSelect(meal)}>{meal.strMeal}</h3>
          <button
            className={`heart-btn ${isFavourite ? 'hearted' : ''}`}
            onClick={() => onToggleFavourite(meal)}
            title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          >
            {isFavourite ? '♥' : '♡'}
          </button>
        </div>
        <p>{meal.strArea} • {meal.strCategory}</p>
        <span className="view-btn" onClick={() => onSelect(meal)}>
          View Recipe →
        </span>
      </div>
    </div>
  )
}

export default RecipeCard