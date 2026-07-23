import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, Row, Col, Tag } from 'antd'
import {
  BookOutlined,
  TrophyOutlined,
  TeamOutlined,
  FireOutlined,
  GlobalOutlined,
} from '@ant-design/icons'
import { coursesService } from '../services/courses'
import { SkeletonLoader } from '../components'
import type { Course } from '../types'

const formatPrice = (price: number) => {
  if (price === 0) return 'Free'
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(price)
}

const LandingPage = () => {
  const navigate = useNavigate()
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { document.title = 'Remote Challenge LMS' }, [])

  useEffect(() => {
    coursesService.list()
      .then((data) => setCourses(data.results || data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-indigo-200 text-sm font-medium mb-4">
              <FireOutlined />
              <span>70-Day Remote Work Preparation Program</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Master Remote Work Skills<br />
              <span className="text-indigo-300">with Guided Mentorship</span>
            </h1>
            <p className="text-lg text-indigo-200 mb-8 max-w-xl">
              An all-in-one learning platform with gamification, real-time leaderboards, 
              and mentor-guided assignments to prepare you for global remote jobs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button type="default" size="large" className="font-semibold" onClick={() => navigate('/register')}>
                Get Started Free
              </Button>
              <Button ghost size="large" onClick={() => navigate('/courses')}>
                Browse Courses
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-12">
            Everything You Need to Land a Remote Job
          </h2>
          <Row gutter={[24, 24]}>
            {[
              { icon: <BookOutlined />, title: 'Structured Modules', desc: 'Step-by-step learning paths with text, video, and resources.' },
              { icon: <TrophyOutlined />, title: 'Gamified Experience', desc: 'Earn XP, level up, collect badges, and compete on leaderboards.' },
              { icon: <TeamOutlined />, title: 'Mentor Guidance', desc: 'Get personalized feedback and grading from experienced mentors.' },
              { icon: <GlobalOutlined />, title: 'Remote-First Focus', desc: 'CV optimization, LinkedIn mastery, and interview preparation.' },
            ].map((f) => (
              <Col xs={24} sm={12} lg={6} key={f.title}>
                <Card className="text-center h-full rounded-xl border-slate-200 hover:shadow-md transition-shadow">
                  <div className="text-3xl text-indigo-600 mb-4">{f.icon}</div>
                  <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-500">{f.desc}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Course Preview */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Available Courses</h2>
              <p className="text-slate-500 mt-1">Start your remote work journey today.</p>
            </div>
            <Button type="link" onClick={() => navigate('/courses')}>View All →</Button>
          </div>

          {loading ? (
            <SkeletonLoader rows={3} type="card" />
          ) : (
            <Row gutter={[16, 16]}>
              {courses.slice(0, 6).map((course) => (
                <Col xs={24} sm={12} lg={8} key={course.id}>
                  <Card
                    hoverable
                    className="rounded-xl border-slate-200 h-full"
                    onClick={() => navigate(`/courses/${course.slug}`)}
                  >
                    <div className="h-32 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-lg mb-4 flex items-center justify-center">
                      <BookOutlined className="text-3xl text-indigo-400" />
                    </div>
                    <Card.Meta
                      title={<span className="text-base font-semibold">{course.title}</span>}
                      description={
                        <div className="space-y-2">
                          <p className="text-xs text-slate-400">by {course.instructor_name}</p>
                          <Tag color={course.price === 0 ? 'green' : 'blue'}>
                            {formatPrice(course.price)}
                          </Tag>
                        </div>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-indigo-600">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Remote Career?</h2>
          <p className="text-indigo-200 mb-8">Join the 70-day challenge and transform your career.</p>
          <Button type="default" size="large" className="font-semibold" onClick={() => navigate('/register')}>
            Create Free Account
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm">
        <p>Remote Challenge LMS — Built for Remote Circle Community</p>
      </footer>
    </div>
  )
}

export default LandingPage
