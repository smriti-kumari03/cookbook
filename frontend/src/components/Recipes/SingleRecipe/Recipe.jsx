import "./recipe.scss";

export default function SingleRecipe({ recipes }) {
  return (
    <div className="recipes-container">
      {recipes.map((recipe) => (
        <div className="recipe" key={recipe.id}>
          <div className="upper-recipe">
            <div className="recipe-photo"></div>
            <h4>{recipe.title}</h4>
          </div>
          <p>{recipe.description}</p>
        </div>
      ))}
    </div>
  );
}
