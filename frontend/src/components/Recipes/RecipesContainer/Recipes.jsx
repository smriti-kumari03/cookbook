import './recipes1.scss'
import SingleRecipe from '../SingleRecipe/Recipe'

export default function Recipes ({recipes}) {
    return <div className="recipes-container">
        <h2>Public Recipes</h2>
        {recipes.map((recipe) => (
        <SingleRecipe recipe={recipe}/>
        ))}
    </div>
}
