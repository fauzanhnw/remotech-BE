import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Tag, message, Collapse } from 'antd'
import {
  TeamOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  PlayCircleOutlined,
} from '@ant-design/icons'
import { coursesService } from '../services/courses'
import { SkeletonLoader } from '../components'
import type { CourseDetail } from '../types'

const formatPrice = (price: number) => {
  if (price === 0) return 'Free'
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(price)
}

const CourseDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)

  useEffect(() => { document.title = 'Course | Remote Challenge' }, [])

  useEffect(() => {
    if (!id) return
    const fetch = async () => {
      try {
        const data = await coursesService.getBySlug(id)
        setCourse(data)
        document.title = `${data.title} | Remote Challenge`
      } catch {
        message.error('Course not found')
        navigate('/courses')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id, navigate])

  const handleEnroll = async () => {
    if (!course) return
    setEnrolling(true)
    try {
      await coursesService.enroll(course.id)
      message.success(course.price === 0 ? 'Enrolled successfully!' : 'Redirecting to payment...')
      navigate(`/courses/${course.slug}/learn`)
    } catch {
      message.error('Enrollment failed')
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) return <SkeletonLoader rows={6} type="card" />
  if (!course) return null

  const totalModules = course.module_categories?.reduce(
    (sum, mc) => sum + mc.modules.length, 0
  ) || 0

  const collapseItems = course.module_categories?.map((mc) => ({
    key: String(mc.id),
    label: (
      <div className="flex items-center justify-between">
        <span className="font-medium">{mc.title}</span>
        <Tag>{mc.modules.length} modules</Tag>
      </div>
    ),
    children: (
      <div className="space-y-2">
        {mc.modules.map((mod) => (
          <div key={mod.id} className="flex items-center gap-3 py-1">
            <PlayCircleOutlined className="text-indigo-500" />
            <span className="text-sm text-slate-700">{mod.title}</span>
          </div>
        ))}
      </div>
    ),
  })) || []

  return (
    <div className="max-w-4xl space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-64 h-40 bg-gradient-to-br from-indigo-100 to-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <TeamOutlined className="text-4xl text-indigo-400" />
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{course.title}</h1>
              <p className="text-slate-500 mt-1">by {course.instructor_name}</p>
            </div>

            <p className="text-slate-600">{course.description}</p>

            <div className="flex flex-wrap gap-3">
              <Tag icon={<DollarOutlined />} color={course.price === 0 ? 'green' : 'blue'}>
                {formatPrice(course.price)}
              </Tag>
              {course.category && <Tag>{course.category.name}</Tag>}
              <Tag icon={<ClockCircleOutlined />}>{totalModules} modules</Tag>
            </div>

            <Button
              type="primary"
              size="large"
              block
              loading={enrolling}
              onClick={handleEnroll}
            >
              {course.price === 0 ? 'Enroll Now — Free' : `Enroll — ${formatPrice(course.price)}`}
            </Button>
          </div>
        </div>
      </div>

      {collapseItems.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Course Syllabus</h2>
          <Collapse items={collapseItems} defaultActiveKey={[String(course.module_categories?.[0]?.id)]} />
        </div>
      )}
    </div>
  )
}

export default CourseDetailPage
