from django.urls import path
from . import views

urlpatterns = [
    path("courses/<int:course_id>/enroll/", views.CreatePaymentView.as_view(), name="enroll"),
    path("payments/callback/", views.PaymentCallbackView.as_view(), name="payment_callback"),
    path("my-enrollments/", views.EnrollmentListView.as_view(), name="my_enrollments"),
    path("payments/", views.PaymentTransactionListView.as_view(), name="payment_list"),
]
