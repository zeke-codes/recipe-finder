function RecipeDetail({ meal, onBack, onToggleFavourite, isFavourite }) {

  /* get ingredients — TheMealDB stores them as
     strIngredient1, strIngredient1... up to 20 */
  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push(`${measure} ${ingredient}`.trim())
    }
  }

  return (
    <div className="recipe-detail">
      <button className="back-btn" onClick={onBack}>
        ← Back to results
      </button>

      <div className="detail-header">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <div className="detail-header-info">
          <span className="detail-tag">{meal.strCategory}</span>
          <span className="detail-tag">{meal.strArea}</span>
          < button 
          className={`heart-btn heart-btn--lg ${isFavourite ? 'hearted' : ''}`}
            onClick={() => onToggleFavourite(meal)}>
                {isFavourite ? '♥ Saved' : '♡ Save Recipe'}
            </button>
          <h2>{meal.strMeal}</h2>
        </div>
      </div>

      <div className="detail-body">
        <div className="ingredients">
          <h3>Ingredients</h3>
          <ul>
            {ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="instructions">
          <h3>Instructions</h3>
          {meal.strInstructions
            .split('\n')
            .filter(step => step.trim() !== '')
            .map((step, index) => (
              <p key={index}>{step}</p>
            ))}
        </div>
      </div>

      {meal.strYoutube && (
        
         <a href={meal.strYoutube}
          target="_blank"
          rel="noopener noreferrer"
          className="youtube-btn"
        >
          ▶ Watch on YouTube
        </a>
      )}
    </div>
  )
}

export default RecipeDetail