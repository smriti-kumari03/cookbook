import Recipes from "../components/Recipes/SingleRecipe/Recipe";
import Cookbooks from "../components/Cookbooks/SingleCookbook/Cookbook";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchPublicRecipes } from "../store/slice/recipeSlice";
import { fetchPublicCookbooks } from "../store/slice/cookbookSlice";

export default function LandingPage() {
  const { items: recipes, status: recipesStatus } = useSelector(
    (state) => state.recipes
  );
  const { items: cookbooks, status: cookbooksStatus } = useSelector(
    (state) => state.cookbooks
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPublicRecipes());
    dispatch(fetchPublicCookbooks());
  }, [dispatch]);

  /* Debug */
  console.log("Recipes: ", recipes);

  return (
    <div className="paging">
      <div>
        {recipesStatus === "loading" && <p>Loading recipes...</p>}
        {cookbooksStatus === "loading" && <p>Loading cookbooks...</p>}
        <Link to="/recipes/create">
          <button>Create a Recipe</button>
        </Link>
      </div>
      <Recipes recipes={recipes} />
      <Cookbooks cookbooks={cookbooks} />
    </div>
  );
}
