from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.utils import timezone
from django.shortcuts import get_object_or_404
from .models import Assignment, Submission
from .serializers import AssignmentSerializer, SubmissionSerializer, GradeSubmissionSerializer
from gamification.models import Leaderboard, UserProgress, Badge, UserBadge


class AssignmentListView(generics.ListCreateAPIView):
    serializer_class = AssignmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Assignment.objects.filter(course_id=self.kwargs["course_id"])

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class AssignmentUpdateView(generics.UpdateAPIView):
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer
    permission_classes = [permissions.IsAuthenticated]


class AssignmentDeleteView(generics.DestroyAPIView):
    queryset = Assignment.objects.all()
    permission_classes = [permissions.IsAuthenticated]


class SubmissionCreateView(generics.CreateAPIView):
    serializer_class = SubmissionSerializer

    def perform_create(self, serializer):
        assignment = get_object_or_404(Assignment, id=self.kwargs["assignment_id"])
        serializer.save(user=self.request.user, assignment=assignment)


class SubmissionListView(generics.ListAPIView):
    serializer_class = SubmissionSerializer

    def get_queryset(self):
        return Submission.objects.filter(assignment_id=self.kwargs["assignment_id"])


class GradeSubmissionView(APIView):
    def post(self, request, submission_id):
        submission = get_object_or_404(Submission, id=submission_id)
        serializer = GradeSubmissionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        submission.score = serializer.validated_data["score"]
        submission.feedback = serializer.validated_data.get("feedback", "")
        submission.status = "graded"
        submission.graded_by = request.user
        submission.graded_at = timezone.now()
        submission.save()

        # Update user XP in profile
        profile = submission.user.profile
        old_level = profile.level
        profile.total_xp += submission.score
        profile.level = max(1, profile.total_xp // 200 + 1)
        profile.save()

        level_up = profile.level > old_level

        # Update leaderboard
        leaderboard, _ = Leaderboard.objects.get_or_create(
            course=submission.assignment.course,
            user=submission.user,
        )
        leaderboard.total_points = profile.total_xp
        leaderboard.save()

        # Check for new badges
        new_badges = []
        badge_checks = [
            ("first-submission", profile.total_xp > 0),
            ("perfect-score", submission.score == (submission.assignment.max_points or 100)),
            ("level-5", profile.level >= 5),
            ("streak-king", profile.streak_days >= 7),
            ("profile-master", bool(profile.avatar and profile.bio)),
        ]
        for slug, condition in badge_checks:
            if condition:
                try:
                    badge = Badge.objects.get(slug=slug)
                    _, created = UserBadge.objects.get_or_create(user=submission.user, badge=badge)
                    if created:
                        new_badges.append({"name": badge.name, "icon": badge.icon})
                except Badge.DoesNotExist:
                    pass

        return Response({
            "submission": SubmissionSerializer(submission).data,
            "level_up": level_up,
            "new_level": profile.level,
            "new_badges": new_badges,
        })
