from rest_framework import serializers
from category.serializer import DietaryCategorySerializer, FoodStyleSerializer


class IngredientNameSerializer(serializers.Serializer):
    name = serializers.CharField()


class IngredientSerializer(serializers.Serializer):
    ingredient = IngredientNameSerializer()
    quantity = serializers.CharField()


class RecipeRequestSerializer(serializers.Serializer):
    user_prompt = serializers.CharField()
    ingredients = serializers.ListField(
        child=serializers.CharField(), required=False, default=[]
    )
    food_styles = serializers.ListField(
        child=serializers.CharField(), required=False, default=[]
    )
    dietary_categories = serializers.ListField(
        child=serializers.CharField(), required=False, default=[]
    )


class RecipeResponseSerializer(serializers.Serializer):
    title = serializers.CharField()
    description = serializers.CharField()
    difficulty = serializers.ChoiceField(choices=['Easy', 'Medium', 'Hard'])
    recipe_ingredients = serializers.ListField(child=IngredientSerializer())
    dietary_categories = serializers.ListField(child=DietaryCategorySerializer())
    food_styles = serializers.ListField(child=FoodStyleSerializer())


class ImageGenerationRequestSerializer(serializers.Serializer):
    prompt = serializers.CharField()
