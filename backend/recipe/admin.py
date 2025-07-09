from django.contrib import admin

from recipe.models import Recipe


@admin.register(Recipe)
class RecipeAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'difficulty', 'user']
    list_filter = ['difficulty', 'created']
    search_fields = ['title', 'description']
    filter_horizontal = ['ingredients', 'dietary_categories', 'food_styles', 'cookbooks']
