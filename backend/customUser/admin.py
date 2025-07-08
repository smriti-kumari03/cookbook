from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser, Activity


@admin.register(Activity)
class ActivityAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    model = CustomUser
    fieldsets = UserAdmin.fieldsets + (
        ('Extra fields', {
            'fields': (
                'job', 'avatar', 'banner', 'location', 'phone_number',
                'about_me', 'following', "friends"
            )
        }),
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'password1', 'password2', 'username', 'first_name', 'last_name'),
        }),
        ('Extra fields', {
            'fields': (
                'job', 'avatar', 'banner', 'location', 'phone_number',
                'about_me', 'following', "friends"
            )
        }),
    )

    filter_horizontal = ['following', "friends"]
