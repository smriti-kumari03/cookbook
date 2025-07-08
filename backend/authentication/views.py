import random
import string

from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from rest_framework.generics import CreateAPIView
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import CodeModel
from .serializers import (RegistrationSerializer, RegistrationValidationSerializer,
                          PasswordResetSerializer, PasswordResetValidationSerializer,
                          MyTokenObtainPairSerializer)

CustomUser = get_user_model()


def code_generator(length=12):
    characters = string.ascii_letters + string.digits
    return ''.join(random.choice(characters) for _ in range(length))


class RegistrationView(CreateAPIView):
    """
    POST /api/registration/
    Expects: { "email": "test@example.com" }
    Sends a verification code to the email.
    """
    serializer_class = RegistrationSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data['email']
        code = code_generator()

        CodeModel.objects.create(email=email, code=code)

        send_mail(
            'Your registration code',
            f'Your registration code is {code}',
            settings.DEFAULT_FROM_EMAIL,
            [email],
            fail_silently=False,
        )

        return Response({'message': 'Verification code sent to your email.'})


class RegistrationValidationView(CreateAPIView):
    serializer_class = RegistrationValidationSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({'message': 'User registered successfully.'})


class PasswordResetView(CreateAPIView):
    serializer_class = PasswordResetSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data['email']
        code = code_generator()
        CodeModel.objects.create(email=email, code=code)

        send_mail(
            'Your password reset code',
            f'Your password reset code is {code}',
            settings.DEFAULT_FROM_EMAIL,
            [email],
            fail_silently=False,
        )

        return Response({'message': 'Password reset code sent to your email.'})


class PasswordResetValidationView(CreateAPIView):
    serializer_class = PasswordResetValidationSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = CustomUser.objects.get(email=serializer.validated_data['email'])
        serializer.update(user, serializer.validated_data)

        return Response({'message': 'Password reset successfully.'})


class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer
