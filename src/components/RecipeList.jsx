import RecipeCard from './RecipeCard'

function RecipeList({ recipes, onSelect, onToggleFavourite, isFavourite }) {
  return (
    <div className="recipe-list">
      {recipes.map(meal => (
        <RecipeCard
          key={meal.idMeal}
          meal={meal}
          onSelect={onSelect}
          onToggleFavourite={onToggleFavourite}
          isFavourite={isFavourite(meal)}
        />
      ))}
    </div>
  )
}

export default RecipeList