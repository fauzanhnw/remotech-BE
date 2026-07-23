from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth import get_user_model
from .models import Badge, UserBadge

User = get_user_model()


def award_badge(user, badge_slug):
    try:
        badge = Badge.objects.get(slug=badge_slug)
        UserBadge.objects.get_or_create(user=user, badge=badge)
    except Badge.DoesNotExist:
        pass


@receiver(post_save, sender="assignments.Submission")
def check_submission_badges(sender, instance, created, **kwargs):
    if instance.status != "graded" or instance.score is None:
        return

    user = instance.user
    profile = user.profile

    # First Submission badge
    if profile.total_xp > 0:
        award_badge(user, "first-submission")

    # Perfect Score badge
    if instance.score == (instance.assignment.max_points or 100):
        award_badge(user, "perfect-score")

    # Level 5 badge
    if profile.level >= 5:
        award_badge(user, "level-5")

    # Streak King badge
    if profile.streak_days >= 7:
        award_badge(user, "streak-king")
