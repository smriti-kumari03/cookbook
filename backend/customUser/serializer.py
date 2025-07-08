from rest_framework import serializers
from .models import CustomUser, Activity
from social.models import FriendRequest


class ActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = ['name']


class CustomUserSerializer(serializers.ModelSerializer):
    things_user_likes = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )
    things_user_likes_display = ActivitySerializer(source='things_user_likes', many=True, read_only=True)

    amount_of_posts = serializers.SerializerMethodField()
    amount_of_likes = serializers.SerializerMethodField()
    amount_of_friends = serializers.SerializerMethodField()
    amount_of_followers = serializers.SerializerMethodField()
    amount_following = serializers.SerializerMethodField()

    logged_in_user_is_following = serializers.SerializerMethodField()
    logged_in_user_is_friends = serializers.SerializerMethodField()
    logged_in_user_received_fr = serializers.SerializerMethodField()
    logged_in_user_sent_fr = serializers.SerializerMethodField()

    class Meta:
        model = CustomUser
        fields = [
            'id', 'email', 'first_name', 'last_name', 'username',
            'job', 'avatar', 'banner', 'location', 'phone_number', 'about_me',
            'things_user_likes',
            'things_user_likes_display',
            'amount_of_posts', 'amount_of_likes', "amount_of_friends", "amount_of_followers", "amount_following",
            'logged_in_user_is_following', 'logged_in_user_is_friends', 'logged_in_user_received_fr', 'logged_in_user_sent_fr',
        ]

    def update(self, instance, validated_data):
        activities = validated_data.pop("things_user_likes", None)
        instance = super().update(instance, validated_data)

        if activities is not None:
            instance.things_user_likes.clear()
            for name in activities:
                activity, _ = Activity.objects.get_or_create(name=name)
                activity.users.add(instance)

        return instance

    def get_amount_of_posts(self, obj):
        return obj.posts.count()

    def get_amount_of_likes(self, obj):
        return sum(post.liked_by.count() for post in obj.posts.all())

    def get_amount_of_friends(self, obj):
        return obj.friends.count()

    def get_amount_of_followers(self, obj):
        return obj.followers.count()

    def get_amount_following(self, obj):
        return obj.following.count()

    def get_logged_in_user_is_following(self, obj):
        user = self.context['request'].user
        return user.is_authenticated and obj in user.following.all()

    def get_logged_in_user_is_friends(self, obj):
        user = self.context['request'].user
        return user.is_authenticated and obj in user.friends.all()

    def get_logged_in_user_received_fr(self, obj):
        user = self.context['request'].user
        return user.is_authenticated and FriendRequest.objects.filter(
            sender=obj, receiver=user, status='pending'
        ).exists()

    def get_logged_in_user_sent_fr(self, obj):
        user = self.context['request'].user
        return user.is_authenticated and FriendRequest.objects.filter(
            sender=user, receiver=obj, status='pending'
        ).exists()


class BasicUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = [
            'id',
            'email',
            'first_name',
            'last_name',
            'username',
            'avatar',
        ]
        read_only_fields = fields
