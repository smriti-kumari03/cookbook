import "./recipe.scss";
import DefaultFood from '../../../assets/food13.jpg'

export default function SingleRecipe({ recipe }) {
  return (
      <>
      
        <div className="recipe" key={recipe.id}>
          <div className="upper-recipe">
            <img className="recipe-photo" src={recipe.image_url_display || DefaultFood} alt="photo"/>
            <h4>{recipe.title}</h4>
          </div>
          <p><i>{recipe.description}</i></p>
        </div>
      
      </>
  );
}
