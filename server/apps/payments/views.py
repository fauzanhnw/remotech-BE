import uuid
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import PaymentTransaction, CourseEnrollment
from .serializers import PaymentTransactionSerializer, CourseEnrollmentSerializer
from courses.models import Course


class CreatePaymentView(APIView):
    def post(self, request, course_id):
        course = get_object_or_404(Course, id=course_id)

        if course.price == 0:
            enrollment, _ = CourseEnrollment.objects.get_or_create(
                user=request.user, course=course
            )
            return Response(CourseEnrollmentSerializer(enrollment).data)

        transaction = PaymentTransaction.objects.create(
            user=request.user,
            course=course,
            amount=course.price,
            midtrans_order_id=f"RC-{uuid.uuid4().hex[:12].upper()}",
            payment_url="https://app.sandbox.midtrans.com/snap/v2/redirect",
        )
        return Response(PaymentTransactionSerializer(transaction).data)


class PaymentCallbackView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        order_id = request.data.get("order_id")
        status_code = request.data.get("transaction_status")

        transaction = get_object_or_404(PaymentTransaction, midtrans_order_id=order_id)

        if status_code == "settlement" or status_code == "capture":
            transaction.status = "success"
            transaction.save()
            CourseEnrollment.objects.get_or_create(
                user=transaction.user, course=transaction.course
            )
        elif status_code == "pending":
            transaction.status = "pending"
            transaction.save()
        else:
            transaction.status = "failed"
            transaction.save()

        return Response({"status": "ok"})


class EnrollmentListView(generics.ListAPIView):
    serializer_class = CourseEnrollmentSerializer

    def get_queryset(self):
        return CourseEnrollment.objects.filter(user=self.request.user, is_active=True)


class PaymentTransactionListView(generics.ListAPIView):
    queryset = PaymentTransaction.objects.all()
    serializer_class = PaymentTransactionSerializer
    permission_classes = [permissions.IsAdminUser]
