import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Tag, Button, Row, Col, Input } from 'antd'
import { SearchOutlined, TeamOutlined } from '@ant-design/icons'
import { coursesService } from '../services/courses'
import { SkeletonLoader, EmptyState } from '../components'
import type { Course } from '../types'

const formatPrice = (price: number) => {
  if (price === 0) return 'Free'
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(price)
}

const CourseCatalogPage = () => {
  const navigate = useNavigate()
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => { document.title = 'Course Catalog | Remote Challenge' }, [])

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await coursesService.list()
        setCourses(data.results || data)
      } catch {
        setCourses([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <SkeletonLoader rows={6} type="card" />

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Course Catalog</h1>
          <p className="text-slate-500 text-sm">Browse courses and start learning.</p>
        </div>
        <Input
          placeholder="Search courses..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
          allowClear
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={search ? 'No courses match your search' : 'No courses available'}
          description={search ? 'Try a different search term.' : 'Check back later for new courses.'}
          actionText={search ? 'Clear search' : undefined}
          onAction={() => setSearch('')}
        />
      ) : (
        <Row gutter={[16, 16]}>
          {filtered.map((course) => (
            <Col xs={24} sm={12} lg={8} key={course.id}>
              <Card
                hoverable
                className="rounded-xl border-slate-200 h-full"
                onClick={() => navigate(`/courses/${course.slug}`)}
              >
                <div className="h-36 bg-gradient-to-br from-indigo-100 to-violet-100 rounded-lg mb-4 flex items-center justify-center">
                  <TeamOutlined className="text-3xl text-indigo-400" />
                </div>
                <Card.Meta
                  title={<span className="text-base font-semibold">{course.title}</span>}
                  description={
                    <div className="space-y-2">
                      <p className="text-xs text-slate-400">by {course.instructor_name}</p>
                      <div className="flex items-center justify-between">
                        <Tag color={course.price === 0 ? 'green' : 'blue'}>
                          {formatPrice(course.price)}
                        </Tag>
                        {course.category && (
                          <Tag>{course.category.name}</Tag>
                        )}
                      </div>
                    </div>
                  }
                />
                <Button type="primary" block className="mt-4">
                  {course.price === 0 ? 'Enroll Free' : 'View Details'}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  )
}

export default CourseCatalogPage
