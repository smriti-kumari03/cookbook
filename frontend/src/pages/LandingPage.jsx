import Recipes from "../components/Recipes/SingleRecipe/Recipe"
import Cookbooks from "../components/Cookbooks/SingleCookbook/Cookbook"

export default function LandingPage(){

    return <div className="paging">
            <Recipes/>
            <Cookbooks/>
    </div>
}