import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchIngredients } from "../store/slice/ingredientSlice";
import { fetchDietaryCategories } from "../store/slice/dietaryCategorySlice";
import { fetchFoodStyles } from "../store/slice/foodStyleSlice";
import { fetchPublicRecipes } from "../store/slice/recipeSlice";
import { fetchPublicCookbooks } from "../store/slice/cookbookSlice";
import { createIngredient } from "../store/slice/ingredientSlice";
import { createRecipe } from "../store/slice/recipeSlice";

export default function CreateRecipePage() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchIngredients());
    dispatch(fetchFoodStyles());
    dispatch(fetchDietaryCategories());
    dispatch(fetchPublicCookbooks()); // se ne hai uno
  }, [dispatch]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "",
    selectedCookbooks: [],
    selectedFoodStyles: [],
    selectedDietaryCategories: [],
    ingredientsToUse: [],
  });

  const [ingredientSearch, setIngredientSearch] = useState("");
  const [ingredientQuantity, setIngredientQuantity] = useState("");

  const [createStatus, setCreateStatus] = useState("idle"); // 'idle' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");

  const allIngredients = useSelector((state) => state.ingredients.list || []);
  const foodStyles = useSelector((state) => state.foodStyles?.list || []);
  const dietaryCategories = useSelector(
    (state) => state.dietaryCategories?.list || []
  );
  const cookbooks = useSelector((state) => state.cookbooks.items || []);
  /*   const user = useSelector((state) => state.user.user); */

  const filteredIngredients = allIngredients.filter((ing) =>
    ing.name.toLowerCase().includes(ingredientSearch.toLowerCase())
  );


  const addIngredientToRecipe = (ingredient) => {
    if (!ingredient || !ingredientQuantity) return;

    const exists = formData.ingredientsToUse.find(
      (i) => i.id === ingredient.id
    );
    if (exists) return;

    setFormData((prev) => ({
      ...prev,
      ingredientsToUse: [
        ...prev.ingredientsToUse,
        {
          id: ingredient.id,
          name: ingredient.name,
          quantity: ingredientQuantity,
        },
      ],
    }));

    setIngredientSearch("");
    setIngredientQuantity("");
  };

  const handleCreateIngredient = async (name) => {
    if (!name) return;

    const result = await dispatch(createIngredient({ name }));
    if (createIngredient.fulfilled.match(result)) {
      const newIngredient = result.payload;
      addIngredientToRecipe(newIngredient);
    }
  };

  const handleSave = async () => {
    if (!validateRecipeForm()) return;

    const payload = {
      title: formData.title,
      description: formData.description,
      difficulty: formData.difficulty,
      dietary_categories: formData.selectedDietaryCategories,
      food_styles: formData.selectedFoodStyles,
      cookbooks: formData.selectedCookbooks.map((id) => {
        const cookbook = cookbooks.find((cb) => cb.id === id);
        return {
          title: cookbook.title,
          description: cookbook.description || "",
          // user: cookbook.user  <-- solo se richiesto
        };
      }),
      recipe_ingredients: formData.ingredientsToUse.map((ing) => ({
        ingredient: ing.id,
        quantity: ing.quantity,
      })),
    };

    setCreateStatus("loading");
    setErrorMessage("");

    try {
      const result = await dispatch(createRecipe(payload)).unwrap();
      setCreateStatus("success"); // <- aggiunta!
      setFormData({
        title: "",
        description: "",
        difficulty: "",
        selectedCookbooks: [],
        selectedFoodStyles: [],
        selectedDietaryCategories: [],
        ingredientsToUse: [],
      });
      console.log(result);
      dispatch(fetchPublicRecipes());
    } catch (err) {
      console.error(err);
      setCreateStatus("error");
      setErrorMessage(err?.detail || "Something went wrong");
    }
  };

  const validateRecipeForm = () => {
    return (
      formData.title.trim() !== "" &&
      formData.description.trim() !== "" &&
      formData.difficulty !== "" &&
      formData.ingredientsToUse.length > 0
    );
  };

  return (
    <div className="create-recipe-page">
      <div className="form-grid">
        <h1>Create a New Recipe</h1>

        {/* TITLE */}
        <section className="form-section">
          <label htmlFor="title"> Recipe Name</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
        </section>

        <section className="form-section">
          <label htmlFor="description">Descibe the step of your recipe</label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          ></textarea>
        </section>

        {/* DIFFICULTY */}
        <section className="form-section">
          <label htmlFor="difficulty">Difficulty:</label>
          <select
            id="difficulty"
            value={formData.difficulty}
            onChange={(e) =>
              setFormData({ ...formData, difficulty: e.target.value })
            }
          >
            <option value="">-- Select difficulty --</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </section>

        {/* COOKBOOKS */}
        <section className="form-section">
          <label htmlFor="cookbooks">Select Cookbooks:</label>
          <select
            id="cookbooks"
            multiple
            value={formData.selectedCookbooks}
            onChange={(e) => {
              const options = [...e.target.selectedOptions].map((opt) =>
                Number(opt.value)
              );
              setFormData({ ...formData, selectedCookbooks: options });
            }}
          >
            {cookbooks.map((cb) => (
              <option key={cb.id} value={cb.id}>
                {cb.title}
              </option>
            ))}
          </select>
        </section>

        {/* FOOD STYLES */}
        <section className="form-section">
          <label htmlFor="foodstyles">Food styles:</label>
          <select
            id="foodstyles"
            multiple
            value={formData.selectedFoodStyles}
            onChange={(e) => {
              const options = [...e.target.selectedOptions].map((opt) =>
                Number(opt.value)
              );
              setFormData({ ...formData, selectedFoodStyles: options });
            }}
          >
            {foodStyles.map((style) => (
              <option key={style.id} value={style.id}>
                {style.name}
              </option>
            ))}
          </select>
        </section>

        {/* DIETARY CATEGORIES */}
        <section className="form-section">
          <label htmlFor="dietary">Dietary categories:</label>
          <select
            id="dietary"
            multiple
            value={formData.selectedDietaryCategories}
            onChange={(e) => {
              const options = [...e.target.selectedOptions].map((opt) =>
                Number(opt.value)
              );
              setFormData({ ...formData, selectedDietaryCategories: options });
            }}
          >
            {dietaryCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </section>

        {/* INGREDIENTS */}
        <section className="form-section ingredients">
          <label>Ingredients:</label>
          <input
            type="text"
            placeholder="Search or add ingredient"
            value={ingredientSearch}
            onChange={(e) => setIngredientSearch(e.target.value)}
          />

          <div className="ingredient-results">
            {filteredIngredients.length > 0 ? (
              filteredIngredients.map((ing) => (
                <div key={ing.id} className="ingredient-item">
                  <span>{ing.name}</span>
                  <button onClick={() => addIngredientToRecipe(ing)}>
                    Add
                  </button>
                </div>
              ))
            ) : (
              <div className="no-match">
                <p>No match found.</p>
                <button
                  onClick={() => handleCreateIngredient(ingredientSearch)}
                >
                  Create ingredient "{ingredientSearch}"
                </button>
              </div>
            )}
          </div>

          <input
            type="text"
            placeholder="Quantity (e.g. 200 g)"
            value={ingredientQuantity}
            onChange={(e) => setIngredientQuantity(e.target.value)}
          />

          <div className="selected-ingredients">
            <h4>Selected ingredients:</h4>
            <ul>
              {formData.ingredientsToUse.map((ing) => (
                <li key={ing.id}>
                  {ing.name} – {ing.quantity}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* IMAGE + AI */}
        <section className="form-section ai-section">
          <button>Upload an image</button>
          <button>Generate Image with AI</button>
        </section>

        <section className="form-section ai-text">
          <label>Generate recipe with AI:</label>
          <textarea placeholder="Description..."></textarea>
          <button>Send</button>
        </section>

        {/* SAVE */}
        <section className="form-section">
          <button
            disabled={!validateRecipeForm() || createStatus === "loading"}
            onClick={handleSave}
          >
            {createStatus === "loading" ? "Saving..." : "SAVE"}
          </button>

          {createStatus === "success" && (
            <p className="success-message">Recipe successfully created! ✅</p>
          )}
          {createStatus === "error" && (
            <p className="error-message">Error: {errorMessage}</p>
          )}
        </section>
      </div>
    </div>
  );
}
