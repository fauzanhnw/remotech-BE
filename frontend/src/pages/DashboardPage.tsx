import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Button, Progress } from 'antd'
import {
  BookOutlined,
  TrophyOutlined,
  FireOutlined,
  RiseOutlined,
} from '@ant-design/icons'
import { StatCard, SkeletonLoader, EmptyState } from '../components'
import { coursesService } from '../services/courses'
import { useAuth } from '../hooks/useAuth'

interface Enrollment {
  id: number
  course: {
    id: number
    title: string
    slug: string
    thumbnail?: string
    instructor_name: string
  }
  enrolled_at: string
  is_active: boolean
}

const XP_PER_LEVEL = 500

const DashboardPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { document.title = 'Dashboard | Remote Challenge' }, [])

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await coursesService.getMyEnrollments()
        setEnrollments(data.results || data)
      } catch {
        setEnrollments([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const xp = user?.total_xp || 0
  const level = user?.level || 1
  const streak = user?.streak_days || 0
  const xpInLevel = xp - (level - 1) * XP_PER_LEVEL
  const xpToNext = XP_PER_LEVEL - xpInLevel

  if (loading) return <SkeletonLoader rows={4} type="card" />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back, {user?.name || 'Learner'}!
        </h1>
        <p className="text-slate-500 mt-1">Here's your learning overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total XP"
          value={xp.toLocaleString()}
          icon={<RiseOutlined />}
          color="indigo"
          subtext={level > 1 ? 'Keep learning!' : 'Start your journey!'}
        />
        <StatCard
          title="Current Level"
          value={`Level ${level}`}
          icon={<TrophyOutlined />}
          color="violet"
          subtext={xpToNext > 0 ? `${xpToNext} XP to next level` : 'Max level!'}
        />
        <StatCard
          title="Streak"
          value={`${streak} Days`}
          icon={<FireOutlined />}
          color="amber"
          subtext={streak > 0 ? '🔥 Keep going!' : 'Start a streak today!'}
        />
        <StatCard
          title="Active Courses"
          value={enrollments.length}
          icon={<BookOutlined />}
          color="emerald"
          subtext={enrollments.length > 0 ? 'In progress' : 'No courses yet'}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">My Courses</h2>
        {enrollments.length === 0 ? (
          <EmptyState
            title="No enrolled courses"
            description="Browse our catalog and enroll in a course to get started."
            actionText="Explore Courses"
            onAction={() => navigate('/courses')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enrollments.map((enrollment) => (
              <Card
                key={enrollment.id}
                hoverable
                className="rounded-xl border border-slate-200"
                onClick={() => navigate(`/courses/${enrollment.course.slug}`)}
                actions={[
                  <Button type="link" onClick={(e) => { e.stopPropagation(); navigate(`/courses/${enrollment.course.slug}/learn`) }}>
                    Continue Learning
                  </Button>,
                ]}
              >
                <Card.Meta
                  title={<span className="text-base font-semibold">{enrollment.course.title}</span>}
                  description={
                    <div className="space-y-2 mt-2">
                      <p className="text-xs text-slate-400">by {enrollment.course.instructor_name}</p>
                      <Progress percent={0} size="small" strokeColor="#4F46E5" />
                    </div>
                  }
                />
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
