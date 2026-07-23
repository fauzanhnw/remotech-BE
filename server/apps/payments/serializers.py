from rest_framework import serializers
from .models import PaymentTransaction, CourseEnrollment


class PaymentTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentTransaction
        fields = "__all__"
        read_only_fields = ("user", "midtrans_order_id", "status")


class CourseEnrollmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseEnrollment
        fields = "__all__"
        read_only_fields = ("user", "enrolled_at")
