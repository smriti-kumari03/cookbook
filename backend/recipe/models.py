from django.conf import settings
from django.db import models
from cookbook.models import Cookbook

class Recipe(models.Model):
    DIFFICULTY_CHOICES = [
        ('Easy', 'Easy'),
        ('Medium', 'Medium'),
        ('Hard', 'Hard'),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField()
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES)
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    # relationship with others fields

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='recipes')
    ingredients = models.ManyToManyField('ingredient.Ingredient', related_name='recipes')
    dietary_categories = models.ManyToManyField('category.DietaryCategory', related_name='recipes', blank=True)
    food_styles = models.ManyToManyField('category.FoodStyle', related_name='recipes', blank=True)
    cookbooks = models.ForeignKey(Cookbook, related_name='recipes', on_delete=models.CASCADE)

    def __str__(self):
        return self.title
