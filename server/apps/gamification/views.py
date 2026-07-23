from rest_framework import generics, permissions
from .models import Badge, UserBadge, UserProgress, Leaderboard
from .serializers import BadgeSerializer, UserBadgeSerializer, UserProgressSerializer, LeaderboardSerializer
from courses.models import Course


class BadgeListView(generics.ListAPIView):
    queryset = Badge.objects.all()
    serializer_class = BadgeSerializer
    permission_classes = [permissions.AllowAny]


class UserBadgeListView(generics.ListAPIView):
    serializer_class = UserBadgeSerializer

    def get_queryset(self):
        return UserBadge.objects.filter(user=self.request.user)


class UserProgressView(generics.RetrieveUpdateAPIView):
    serializer_class = UserProgressSerializer

    def get_object(self):
        course = Course.objects.get(id=self.kwargs["course_id"])
        obj, _ = UserProgress.objects.get_or_create(
            user=self.request.user,
            course=course,
        )
        return obj


class LeaderboardListView(generics.ListAPIView):
    serializer_class = LeaderboardSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Leaderboard.objects.filter(
            course_id=self.kwargs["course_id"]
        ).order_by("rank")
