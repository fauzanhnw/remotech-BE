from django.db import models
from django.conf import settings


class Badge(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    icon = models.CharField(max_length=50, help_text="Emoji or icon identifier")
    category = models.CharField(
        max_length=50,
        choices=[
            ("submission", "First Submission"),
            ("streak", "Streak Master"),
            ("score", "Perfect Score"),
            ("level", "Level Up"),
            ("milestone", "Milestone"),
        ],
        default="milestone",
    )
    xp_reward = models.IntegerField(default=0)
    criteria = models.JSONField(default=dict, help_text="JSON conditions to unlock this badge")

    class Meta:
        db_table = "badges"

    def __str__(self):
        return self.name


class UserBadge(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="badges"
    )
    badge = models.ForeignKey(Badge, on_delete=models.CASCADE, related_name="user_badges")
    unlocked_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "user_badges"
        unique_together = ["user", "badge"]

    def __str__(self):
        return f"{self.user.username} - {self.badge.name}"


class UserProgress(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="progress"
    )
    course = models.ForeignKey(
        "courses.Course", on_delete=models.CASCADE, related_name="user_progress"
    )
    completed_modules = models.ManyToManyField(
        "courses.Module", blank=True, related_name="completed_by"
    )
    progress_percent = models.FloatField(default=0.0)
    last_accessed = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "user_progress"
        unique_together = ["user", "course"]

    def __str__(self):
        return f"{self.user.username} - {self.course.title} ({self.progress_percent:.0f}%)"


class Leaderboard(models.Model):
    course = models.ForeignKey(
        "courses.Course", on_delete=models.CASCADE, related_name="leaderboard"
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="leaderboard_entries"
    )
    total_points = models.IntegerField(default=0)
    rank = models.IntegerField(null=True, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "leaderboard"
        unique_together = ["course", "user"]
        ordering = ["rank"]

    def __str__(self):
        return f"{self.user.username} - {self.course.title} (#{self.rank})"
