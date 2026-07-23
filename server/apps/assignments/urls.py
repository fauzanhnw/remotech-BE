from django.urls import path
from . import views

urlpatterns = [
    path("courses/<int:course_id>/assignments/", views.AssignmentListView.as_view(), name="assignment_list"),
    path("assignments/<int:assignment_id>/update/", views.AssignmentUpdateView.as_view(), name="assignment_update"),
    path("assignments/<int:assignment_id>/delete/", views.AssignmentDeleteView.as_view(), name="assignment_delete"),
    path("assignments/<int:assignment_id>/submissions/", views.SubmissionListView.as_view(), name="submission_list"),
    path("assignments/<int:assignment_id>/submit/", views.SubmissionCreateView.as_view(), name="submit_assignment"),
    path("submissions/<int:submission_id>/grade/", views.GradeSubmissionView.as_view(), name="grade_submission"),
]
