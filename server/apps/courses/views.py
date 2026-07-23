from rest_framework import generics, permissions, filters
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from .models import Category, Course, ModuleCategory, Module, ModuleContent
from .serializers import (
    CategorySerializer,
    CourseListSerializer,
    CourseDetailSerializer,
    CourseWriteSerializer,
    ModuleCategorySerializer,
    ModuleCategoryWriteSerializer,
    ModuleSerializer,
    ModuleWriteSerializer,
    ModuleContentSerializer,
    ModuleContentWriteSerializer,
)


class IsMentorOrAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in ("mentor", "admin")


class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]


class CategoryCreateView(generics.CreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.IsAdminUser]


class CourseListView(generics.ListAPIView):
    serializer_class = CourseListSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["title", "description"]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.role in ("mentor", "admin"):
            return Course.objects.all()
        return Course.objects.filter(is_published=True)


class CourseCreateView(generics.CreateAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseWriteSerializer
    permission_classes = [IsMentorOrAdmin]


class CourseDetailView(generics.RetrieveAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = "slug"


class CourseUpdateView(generics.UpdateAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseWriteSerializer
    permission_classes = [IsMentorOrAdmin]
    lookup_field = "slug"


class CourseDeleteView(generics.DestroyAPIView):
    queryset = Course.objects.all()
    permission_classes = [IsMentorOrAdmin]
    lookup_field = "slug"


class ModuleCategoryListCreateView(generics.ListCreateAPIView):
    serializer_class = ModuleCategoryWriteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ModuleCategory.objects.filter(course_id=self.kwargs["course_id"])

    def perform_create(self, serializer):
        serializer.save(course_id=self.kwargs["course_id"])


class ModuleCategoryUpdateView(generics.UpdateAPIView):
    queryset = ModuleCategory.objects.all()
    serializer_class = ModuleCategoryWriteSerializer
    permission_classes = [IsMentorOrAdmin]


class ModuleCategoryDeleteView(generics.DestroyAPIView):
    queryset = ModuleCategory.objects.all()
    permission_classes = [IsMentorOrAdmin]


class ModuleListCreateView(generics.ListCreateAPIView):
    serializer_class = ModuleWriteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Module.objects.filter(category_id=self.kwargs["category_id"])

    def perform_create(self, serializer):
        serializer.save(category_id=self.kwargs["category_id"])


class ModuleUpdateView(generics.UpdateAPIView):
    queryset = Module.objects.all()
    serializer_class = ModuleWriteSerializer
    permission_classes = [IsMentorOrAdmin]


class ModuleDeleteView(generics.DestroyAPIView):
    queryset = Module.objects.all()
    permission_classes = [IsMentorOrAdmin]


class ModuleContentListCreateView(generics.ListCreateAPIView):
    serializer_class = ModuleContentWriteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ModuleContent.objects.filter(module_id=self.kwargs["module_id"])

    def perform_create(self, serializer):
        serializer.save(module_id=self.kwargs["module_id"])


class ModuleContentUpdateView(generics.UpdateAPIView):
    queryset = ModuleContent.objects.all()
    serializer_class = ModuleContentWriteSerializer
    permission_classes = [IsMentorOrAdmin]


class ModuleContentDeleteView(generics.DestroyAPIView):
    queryset = ModuleContent.objects.all()
    permission_classes = [IsMentorOrAdmin]


class MyCoursesListView(generics.ListAPIView):
    serializer_class = CourseListSerializer
    permission_classes = [IsMentorOrAdmin]

    def get_queryset(self):
        return Course.objects.filter(instructor=self.request.user)
