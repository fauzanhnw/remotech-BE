from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils import timezone
from datetime import timedelta
from users.models import UserProfile
from courses.models import Category, Course, ModuleCategory, Module, ModuleContent
from assignments.models import Assignment, Submission
from gamification.models import Badge, UserBadge, UserProgress, Leaderboard

User = get_user_model()


class Command(BaseCommand):
    help = "Seed database with realistic mock data for Remote Challenge LMS"

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding database...")

        # Create users
        mentor = User.objects.create_user(
            username="mentor1",
            email="mentor@example.com",
            password="password123",
            role="mentor",
        )
        UserProfile.objects.create(user=mentor, total_xp=0, level=1)

        participant1 = User.objects.create_user(
            username="participant1",
            email="participant1@example.com",
            password="password123",
            role="participant",
        )
        UserProfile.objects.create(user=participant1, total_xp=450, level=3, streak_days=5)

        participant2 = User.objects.create_user(
            username="participant2",
            email="participant2@example.com",
            password="password123",
            role="participant",
        )
        UserProfile.objects.create(user=participant2, total_xp=280, level=2, streak_days=3)

        admin = User.objects.create_superuser(
            username="admin",
            email="admin@example.com",
            password="admin123",
            role="admin",
        )
        UserProfile.objects.create(user=admin, total_xp=0, level=1)

        self.stdout.write("  Created users")

        # Create categories
        cat_cv = Category.objects.create(name="CV & Portfolio", slug="cv-portfolio")
        cat_linkedin = Category.objects.create(name="LinkedIn Optimization", slug="linkedin-optimization")
        cat_interview = Category.objects.create(name="Interview Preparation", slug="interview-preparation")
        cat_remote = Category.objects.create(name="Remote Work Skills", slug="remote-work-skills")

        self.stdout.write("  Created categories")

        # Create courses
        course1 = Course.objects.create(
            title="LinkedIn Optimization Masterclass",
            slug="linkedin-optimization-masterclass",
            description="Master LinkedIn optimization to attract recruiters and land your dream remote job.",
            category=cat_linkedin,
            instructor=mentor,
            price=0,
            is_published=True,
        )

        course2 = Course.objects.create(
            title="Build Your Remote CV",
            slug="build-your-remote-cv",
            description="Create a compelling CV that stands out for global remote positions.",
            category=cat_cv,
            instructor=mentor,
            price=149000,
            is_published=True,
        )

        self.stdout.write("  Created courses")

        # Create module categories and modules
        mc1 = ModuleCategory.objects.create(course=course1, title="Profile Fundamentals", order=1)
        m1 = Module.objects.create(category=mc1, title="Understanding LinkedIn Algorithm", order=1)
        ModuleContent.objects.create(module=m1, title="How LinkedIn Ranks Profiles", body="LinkedIn's algorithm ranks profiles based on keyword relevance, engagement, and profile completeness. Ensure your profile is 100% complete with a professional photo, banner, and detailed experience sections.", order=1)
        ModuleContent.objects.create(module=m1, title="Keyword Research for Your Industry", body="Use LinkedIn search and tools to find the top keywords in your industry. Include these in your headline, about section, and skills.", order=2)

        m2 = Module.objects.create(category=mc1, title="Crafting a Powerful Headline", order=2)
        ModuleContent.objects.create(module=m2, title="Headline Best Practices", body="Your headline is the first thing recruiters see. Use a combination of your job title, key skills, and value proposition.", order=1)

        mc2 = ModuleCategory.objects.create(course=course1, title="Content Strategy", order=2)
        m3 = Module.objects.create(category=mc2, title="Creating Engaging Posts", order=1)
        ModuleContent.objects.create(module=m3, title="Post Types That Work", body="Share insights, case studies, and personal stories. Use carousels and videos for higher engagement.", order=1)

        mc3 = ModuleCategory.objects.create(course=course2, title="CV Structure", order=1)
        m4 = Module.objects.create(category=mc3, title="Remote-Ready CV Format", order=1)
        ModuleContent.objects.create(module=m4, title="International CV Standards", body="Remote positions expect concise, achievement-oriented CVs. Use bullet points and quantify accomplishments.", order=1)

        self.stdout.write("  Created modules & content")

        # Create assignments
        now = timezone.now()
        assign1 = Assignment.objects.create(
            course=course1,
            title="Optimize Your LinkedIn Profile",
            description="Apply the strategies from Module 1 to optimize your LinkedIn profile headline, about section, and featured skills.",
            max_points=100,
            deadline=now + timedelta(days=7),
            created_by=mentor,
        )

        assign2 = Assignment.objects.create(
            course=course1,
            title="LinkedIn Content Post",
            description="Create and publish one LinkedIn post related to your industry. Submit the post URL.",
            max_points=75,
            deadline=now + timedelta(days=14),
            created_by=mentor,
        )

        assign3 = Assignment.objects.create(
            course=course2,
            title="Draft Your Remote CV",
            description="Create a remote-ready CV following the structure taught in Module 1.",
            max_points=100,
            deadline=now + timedelta(days=10),
            created_by=mentor,
        )

        self.stdout.write("  Created assignments")

        # Create submissions
        Submission.objects.create(
            assignment=assign1,
            user=participant1,
            url="https://linkedin.com/in/participant1",
            status="graded",
            score=85,
            feedback="Great headline optimization! Consider adding more skills.",
            graded_by=mentor,
            graded_at=now - timedelta(days=1),
        )

        Submission.objects.create(
            assignment=assign1,
            user=participant2,
            url="https://linkedin.com/in/participant2",
            status="submitted",
        )

        self.stdout.write("  Created submissions")

        # Create badges
        badges_data = [
            {"name": "First Submission", "slug": "first-submission", "description": "Submit your first assignment", "icon": "📝", "category": "submission", "xp_reward": 50, "criteria": {"submissions": 1}},
            {"name": "Profile Master", "slug": "profile-master", "description": "Complete your profile 100%", "icon": "👤", "category": "milestone", "xp_reward": 100, "criteria": {"profile_complete": True}},
            {"name": "Streak King", "slug": "streak-king", "description": "Maintain a 7-day streak", "icon": "🔥", "category": "streak", "xp_reward": 200, "criteria": {"streak_days": 7}},
            {"name": "Perfect Score", "slug": "perfect-score", "description": "Get 100 on any assignment", "icon": "🎯", "category": "score", "xp_reward": 150, "criteria": {"perfect_score": 1}},
            {"name": "Level 5", "slug": "level-5", "description": "Reach level 5", "icon": "⭐", "category": "level", "xp_reward": 300, "criteria": {"level": 5}},
        ]
        for bd in badges_data:
            Badge.objects.create(**bd)

        self.stdout.write("  Created badges")

        # Create user progress and leaderboard
        up1 = UserProgress.objects.create(user=participant1, course=course1, progress_percent=45.0)
        up1.completed_modules.add(m1, m2)

        up2 = UserProgress.objects.create(user=participant2, course=course1, progress_percent=20.0)
        up2.completed_modules.add(m1)

        Leaderboard.objects.create(course=course1, user=participant1, total_points=450, rank=1)
        Leaderboard.objects.create(course=course1, user=participant2, total_points=280, rank=2)

        self.stdout.write(self.style.SUCCESS("Database seeded successfully!"))
