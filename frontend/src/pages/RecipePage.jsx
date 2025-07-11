import { useDispatch, useSelector } from "react-redux";
import { fetchPublicRecipes } from "../store/slice/recipeSlice";
import { fetchPublicCookbooks } from "../store/slice/cookbookSlice";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import './recipePage.scss'
import DefaultFood from '../assets/food4.jpg'
import Texture from '../assets/texture2.avif'


export default function RecipePage() {
    

    const { items: recipes, status: recipesStatus } = useSelector(
        (state) => state.recipes
      );
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchPublicRecipes());
        dispatch(fetchPublicCookbooks());
      }, [dispatch]);
    
    const recipe = recipes[2]
    if (!recipes || recipes.length < 2) return <div>Loading recipe...</div>;


    return <>
        <h1 className="recipe-title">{recipe.title}</h1>
        <div className="outer-recipe-d">

                <div className="upper-recipe-d" style={{
                            backgroundImage: `url(${recipe.image_url_display || DefaultFood})`,
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: 'cover',
                            
                        }}>
                    <div className="ingredients">
                        Ingredients:
                        {recipe.recipe_ingredients.map((ing)=>(
                            
                            <div className="ingredient" key={ing.ingredient.id}>
                                <br/>♦  {ing.ingredient.name} - {ing.quantity}
                            </div>
                        ))}
                    </div>

                    <div className="left-upper-recipe">
                            <div className="detailed-details">
                            <div><b>Author:</b> {recipe.user.username || recipe.user.first_name}</div>
                            <div>Created: {new Date(recipe.created).toLocaleDateString()}</div>
                            <div>Updated: {new Date(recipe.updated).toLocaleDateString()}</div>
                            {recipe.cookbooks.length > 0 && <div>
                                <b>Cookbooks:</b>{recipe.cookbooks.map((cookbook)=>(
                                    <span>{cookbook.title}, </span>
                                ))}
                                </div>}
                            </div>
                            
                    </div>
                </div>

                <div className="lower-recipe-d" style={{
                            backgroundImage: `url(${Texture})`,
                            backgroundRepeat: 'no-repeat',
                            backgroundSize: 'cover'
                        }}>
                    <div className="recipe-steps"><b>Steps:</b><br/><br/>{recipe.description}</div>

                    <div className="middle-lower-recipe">
                    {recipe.dietary_categories_output.length > 0 && <div>
                                <b>Category: </b>{recipe.dietary_categories_output.map((category)=>(
                                    <span>{category.name}, </span>
                                ))}
                                </div>}<br/>
                    {recipe.food_styles_output.length > 0 && <div>
                                <b>Food Style: </b>{recipe.food_styles_output.map((style)=>(
                                    <span>{style.name}, </span>
                                ))}
                                </div>}
                            </div>


                    <img src={recipe.image_url_display || DefaultFood} className="recipe-images"></img>
                </div>

                <div className="lower-button-recipe">
                <Link to={'/'} className="login">←  Back to recipes</Link>
                </div>
        </div>
        </>
}