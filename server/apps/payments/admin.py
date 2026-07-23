from django.contrib import admin
from .models import PaymentTransaction, CourseEnrollment


@admin.register(PaymentTransaction)
class PaymentTransactionAdmin(admin.ModelAdmin):
    list_display = ("user", "course", "amount", "status", "created_at")
    list_filter = ("status",)


@admin.register(CourseEnrollment)
class CourseEnrollmentAdmin(admin.ModelAdmin):
    list_display = ("user", "course", "enrolled_at", "is_active")
    list_filter = ("is_active",)
