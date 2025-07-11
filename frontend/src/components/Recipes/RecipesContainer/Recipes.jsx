import './recipes1.scss'
import SingleRecipe from '../SingleRecipe/Recipe'

export default function Recipes ({recipes}) {
    return <div className="recipes-container">
        <h2 className='main-title'>Public Recipes</h2>
        <div className='recipe-item'>
        {recipes.map((recipe) => (
        <SingleRecipe recipe={recipe} key={recipe.id}/>
        ))}
        </div>
    </div>
}
