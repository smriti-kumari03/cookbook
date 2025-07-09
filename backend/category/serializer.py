from category.models import DietaryCategory, FoodStyle
from rest_framework import serializers


class DietaryCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = DietaryCategory
        fields = '__all__'


class FoodStyleSerializer(serializers.ModelSerializer):
    class Meta:
        model = FoodStyle
        fields = '__all__'
