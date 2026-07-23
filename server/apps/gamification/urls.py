from django.urls import path
from . import views

urlpatterns = [
    path("badges/", views.BadgeListView.as_view(), name="badges"),
    path("my-badges/", views.UserBadgeListView.as_view(), name="my_badges"),
    path("courses/<int:course_id>/progress/", views.UserProgressView.as_view(), name="progress"),
    path("courses/<int:course_id>/leaderboard/", views.LeaderboardListView.as_view(), name="leaderboard"),
]
