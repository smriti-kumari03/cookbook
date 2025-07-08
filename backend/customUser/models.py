from django.contrib.auth.models import AbstractUser
from django.db import models
from django.conf import settings


class CustomUser(AbstractUser):
    username = models.CharField(max_length=150, unique=True, blank=True, null=True)
    email = models.EmailField(unique=True)

    job = models.CharField(max_length=200, blank=True)
    avatar = models.URLField(blank=True, null=True)
    banner = models.URLField(blank=True, null=True)

    location = models.CharField(max_length=200, blank=True)
    phone_number = models.CharField(max_length=30, blank=True)
    about_me = models.TextField(max_length=1000, blank=True)

    following = models.ManyToManyField('self', symmetrical=False, related_name='followers', blank=True)
    friends = models.ManyToManyField("self", symmetrical=True, blank=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return self.email


class Activity(models.Model):
    users = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name='things_user_likes'
    )
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name
