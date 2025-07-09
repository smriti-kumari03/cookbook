from cookbook.models import Cookbook
from rest_framework import serializers


class CookbookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cookbook
        fields = '__all__'
