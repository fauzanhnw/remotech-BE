from rest_framework import serializers
from .models import Category, Course, ModuleCategory, Module, ModuleContent


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"


class ModuleContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModuleContent
        exclude = ("module",)


class ModuleContentWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModuleContent
        fields = "__all__"


class ModuleSerializer(serializers.ModelSerializer):
    contents = ModuleContentSerializer(many=True, read_only=True)

    class Meta:
        model = Module
        fields = "__all__"


class ModuleWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Module
        fields = "__all__"


class ModuleCategorySerializer(serializers.ModelSerializer):
    modules = ModuleSerializer(many=True, read_only=True)

    class Meta:
        model = ModuleCategory
        fields = "__all__"


class ModuleCategoryWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModuleCategory
        fields = "__all__"


class CourseListSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    instructor_name = serializers.CharField(source="instructor.username", read_only=True)

    class Meta:
        model = Course
        fields = ("id", "title", "slug", "description", "category", "instructor_name", "price", "thumbnail", "is_published")


class CourseDetailSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    instructor_name = serializers.CharField(source="instructor.username", read_only=True)
    module_categories = ModuleCategorySerializer(many=True, read_only=True)

    class Meta:
        model = Course
        fields = "__all__"


class CourseWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ("title", "slug", "description", "category", "price", "thumbnail", "is_published")

    def create(self, validated_data):
        validated_data["instructor"] = self.context["request"].user
        return super().create(validated_data)
