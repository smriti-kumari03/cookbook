import Recipes from "../components/Recipes/SingleRecipe/Recipe";
import Cookbooks from "../components/Cookbooks/SingleCookbook/Cookbook";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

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
        <h2>Public Recipes</h2>
        {recipesStatus === "loading" && <p>Loading recipes...</p>}
        <h2>Public Cookbooks</h2>
        {cookbooksStatus === "loading" && <p>Loading cookbooks...</p>}
      </div>
      <Recipes recipes={recipes} />
      <Cookbooks cookbooks={cookbooks} />
    </div>
  );
}
