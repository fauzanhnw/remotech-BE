from django.urls import path
from . import views

urlpatterns = [
    path("categories/", views.CategoryListView.as_view(), name="categories"),
    path("categories/create/", views.CategoryCreateView.as_view(), name="category_create"),
    path("courses/", views.CourseListView.as_view(), name="course_list"),
    path("courses/create/", views.CourseCreateView.as_view(), name="course_create"),
    path("courses/my-courses/", views.MyCoursesListView.as_view(), name="my_courses"),
    path("courses/<slug:slug>/", views.CourseDetailView.as_view(), name="course_detail"),
    path("courses/<slug:slug>/update/", views.CourseUpdateView.as_view(), name="course_update"),
    path("courses/<slug:slug>/delete/", views.CourseDeleteView.as_view(), name="course_delete"),
    path("courses/<int:course_id>/module-categories/", views.ModuleCategoryListCreateView.as_view(), name="module_category_list_create"),
    path("module-categories/<int:pk>/update/", views.ModuleCategoryUpdateView.as_view(), name="module_category_update"),
    path("module-categories/<int:pk>/delete/", views.ModuleCategoryDeleteView.as_view(), name="module_category_delete"),
    path("module-categories/<int:category_id>/modules/", views.ModuleListCreateView.as_view(), name="module_list_create"),
    path("modules/<int:pk>/update/", views.ModuleUpdateView.as_view(), name="module_update"),
    path("modules/<int:pk>/delete/", views.ModuleDeleteView.as_view(), name="module_delete"),
    path("modules/<int:module_id>/contents/", views.ModuleContentListCreateView.as_view(), name="module_content_list_create"),
    path("contents/<int:pk>/update/", views.ModuleContentUpdateView.as_view(), name="module_content_update"),
    path("contents/<int:pk>/delete/", views.ModuleContentDeleteView.as_view(), name="module_content_delete"),
]
