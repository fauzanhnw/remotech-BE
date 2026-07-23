from django.db import models
from django.conf import settings


class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    class Meta:
        db_table = "categories"
        verbose_name_plural = "categories"

    def __str__(self):
        return self.name


class Course(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    category = models.ForeignKey(
        Category, on_delete=models.SET_NULL, null=True, related_name="courses"
    )
    instructor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="courses",
        limit_choices_to={"role__in": ["mentor", "admin"]},
    )
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    thumbnail = models.URLField(blank=True, null=True)
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "courses"

    def __str__(self):
        return self.title


class ModuleCategory(models.Model):
    course = models.ForeignKey(
        Course, on_delete=models.CASCADE, related_name="module_categories"
    )
    title = models.CharField(max_length=200)
    order = models.IntegerField(default=0)

    class Meta:
        db_table = "module_categories"
        verbose_name_plural = "module categories"
        ordering = ["order"]

    def __str__(self):
        return f"{self.course.title} - {self.title}"


class Module(models.Model):
    category = models.ForeignKey(
        ModuleCategory, on_delete=models.CASCADE, related_name="modules"
    )
    title = models.CharField(max_length=200)
    order = models.IntegerField(default=0)

    class Meta:
        db_table = "modules"
        ordering = ["order"]

    def __str__(self):
        return self.title


class ModuleContent(models.Model):
    module = models.ForeignKey(
        Module, on_delete=models.CASCADE, related_name="contents"
    )
    content_type = models.CharField(
        max_length=20,
        choices=[("text", "Text"), ("video", "Video"), ("link", "Link"), ("file", "File")],
        default="text",
    )
    title = models.CharField(max_length=200)
    body = models.TextField(blank=True)
    url = models.URLField(blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        db_table = "module_contents"
        ordering = ["order"]

    def __str__(self):
        return self.title
