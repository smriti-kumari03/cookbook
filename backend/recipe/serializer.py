from rest_framework import serializers
from recipe.models import Recipe, RecipeIngredient
from ingredient.models import Ingredient


class IngredientFlexibleField(serializers.Field):
    def to_internal_value(self, data):
        if isinstance(data, int):
            try:
                return Ingredient.objects.get(id=data)
            except Ingredient.DoesNotExist:
                raise serializers.ValidationError(f"Ingredient with id {data} does not exist.")
        elif isinstance(data, dict) and "name" in data:
            name = data["name"].strip().lower()
            ingredient, created = Ingredient.objects.get_or_create(name=name)
            return ingredient
        raise serializers.ValidationError("Ingredient must be an ID or {'name': ...}.")

    def to_representation(self, obj):
        return {
            "id": obj.id,
            "name": obj.name
        }


class RecipeIngredientSerializer(serializers.ModelSerializer):
    ingredient = IngredientFlexibleField()

    class Meta:
        model = RecipeIngredient
        fields = ['ingredient', 'quantity']


class RecipeSerializer(serializers.ModelSerializer):
    recipe_ingredients = RecipeIngredientSerializer(many=True)

    class Meta:
        model = Recipe
        fields = [
            'id', 'title', 'description', 'difficulty',
            'user', 'dietary_categories', 'food_styles', 'cookbooks',
            'recipe_ingredients', 'created', 'updated'
        ]

    def create(self, validated_data):
        ingredients_data = validated_data.pop('recipe_ingredients')
        dietary_categories = validated_data.pop('dietary_categories', [])
        food_styles = validated_data.pop('food_styles', [])
        cookbooks = validated_data.pop('cookbooks', [])

        recipe = Recipe.objects.create(**validated_data)

        # Many-to-many relationships
        recipe.dietary_categories.set(dietary_categories)
        recipe.food_styles.set(food_styles)
        recipe.cookbooks.set(cookbooks)

        for item in ingredients_data:
            RecipeIngredient.objects.create(
                recipe=recipe,
                ingredient=item['ingredient'],
                quantity=item['quantity']
            )

        return recipe


"""
This is an example of how the body of a POST request should look like at the endpoint /recipes/create/ :

{
  "title": "Pasta with pesto",
  "description": "With fresh basil",
  "difficulty": "Easy",
  "dietary_categories": [1],
  "food_styles": [2],
  "cookbooks": [1],
  "recipe_ingredients": [
    { "ingredient": {"name": "carrots"}, "quantity": "200 g" }, # unknown ingredient
    { "ingredient": 2, "quantity": "2 tablespoons" } # known ingredient
  ]
}

ingredient: is the ID of the ingredient (1 = "Pasta", 2 = "Basil", etc..)
quantity: is the exact amount for that ingredient in this recipe

"""
