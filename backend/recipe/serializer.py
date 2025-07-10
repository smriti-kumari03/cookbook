from rest_framework import serializers
from recipe.models import Recipe, RecipeIngredient
from ingredient.models import Ingredient


class RecipeIngredientSerializer(serializers.ModelSerializer):
    ingredient = serializers.PrimaryKeyRelatedField(queryset=Ingredient.objects.all())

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
        recipe = Recipe.objects.create(**validated_data)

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
    { "ingredient": {"name": "carrots"}, "quantity": "200 g" },
    { "ingredient": 2, "quantity": "2 tablespoons" }
  ]
}

ingredient: is the ID of the ingredient (1 = "Pasta", 2 = "Basil", etc..)
quantity: is the exact amount for that ingredient in this recipe

"""
