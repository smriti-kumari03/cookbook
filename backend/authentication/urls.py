from django.urls import path
from rest_framework_simplejwt import views as jwt_views

from .views import (RegistrationView, RegistrationValidationView, PasswordResetView, PasswordResetValidationView,
                    MyTokenObtainPairView)

urlpatterns = [
    path('registration/', RegistrationView.as_view()),
    path('registration/validation/', RegistrationValidationView.as_view()),

    path('password-reset/', PasswordResetView.as_view()),
    path('password-reset/validation/', PasswordResetValidationView.as_view()),

    path('token/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', jwt_views.TokenRefreshView.as_view(), name='token_refresh'),
    path('token/verify/', jwt_views.TokenVerifyView.as_view(), name='token_verify'),
]
