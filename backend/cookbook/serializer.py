from rest_framework import serializers

from cookbook.models import Cookbook
from customUser.serializer import CustomUserSerializer
from recipe.basic_serializer import BasicRecipeSerializer


class CookbookSerializer(serializers.ModelSerializer):
    user = CustomUserSerializer(read_only=True)
    recipes = BasicRecipeSerializer(many=True, read_only=True)

    class Meta:
        model = Cookbook
        fields = ['id', 'title', 'description', 'user', 'created', 'updated', 'recipes', 'image']
