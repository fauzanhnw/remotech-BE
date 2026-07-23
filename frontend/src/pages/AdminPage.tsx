import { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Button, Skeleton } from 'antd'
import {
  SettingOutlined,
  UserOutlined,
  BookOutlined,
  TrophyOutlined,
  DatabaseOutlined,
  SafetyOutlined,
} from '@ant-design/icons'
import api from '../services/api'

const AdminPage = () => {
  const [stats, setStats] = useState({ users: 0, courses: 0, enrollments: 0, transactions: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => { document.title = 'Admin Panel | Remote Challenge' }, [])

  useEffect(() => {
    const fetch = async () => {
      try {
        const [users, courses, enrollments, payments] = await Promise.all([
          api.get('/users/').catch(() => ({ data: { count: 0 } })),
          api.get('/courses/').catch(() => ({ data: { count: 0 } })),
          api.get('/my-enrollments/').catch(() => ({ data: { count: 0 } })),
          api.get('/payments/').catch(() => ({ data: { count: 0 } })),
        ])
        setStats({
          users: users.data.count ?? (users.data.results || users.data)?.length ?? 0,
          courses: courses.data.count ?? (courses.data.results || courses.data)?.length ?? 0,
          enrollments: enrollments.data.count ?? (enrollments.data.results || enrollments.data)?.length ?? 0,
          transactions: payments.data.count ?? (payments.data.results || payments.data)?.length ?? 0,
        })
      } catch {
        // keep defaults
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
          <p className="text-slate-500 text-sm">System administration and user management.</p>
        </div>
        <Button type="primary" icon={<SettingOutlined />} href="/admin/" target="_blank">
          Open Django Admin
        </Button>
      </div>

      {loading ? (
        <Row gutter={[16, 16]}>
          {[1,2,3,4].map(i => <Col xs={24} sm={12} lg={6} key={i}><Card><Skeleton active paragraph={{ rows: 1 }} title={{ width: '60%' }} /></Card></Col>)}
        </Row>
      ) : (
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card className="rounded-xl border-slate-200">
              <Statistic title="Users" value={stats.users} prefix={<UserOutlined />} />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="rounded-xl border-slate-200">
              <Statistic title="Courses" value={stats.courses} prefix={<BookOutlined />} />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="rounded-xl border-slate-200">
              <Statistic title="Enrollments" value={stats.enrollments} prefix={<TrophyOutlined />} />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="rounded-xl border-slate-200">
              <Statistic title="Transactions" value={stats.transactions} prefix={<DatabaseOutlined />} />
            </Card>
          </Col>
        </Row>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card
          className="rounded-xl border-slate-200 cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => window.open('/admin/', '_blank')}
        >
          <div className="flex items-center gap-4">
            <SafetyOutlined className="text-3xl text-indigo-600" />
            <div>
              <h3 className="font-semibold text-slate-900">Django Administration</h3>
              <p className="text-sm text-slate-500">Manage users, roles, and database tables</p>
            </div>
          </div>
        </Card>

        <Card
          className="rounded-xl border-slate-200 cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => window.open('/admin/auth/user/', '_blank')}
        >
          <div className="flex items-center gap-4">
            <UserOutlined className="text-3xl text-indigo-600" />
            <div>
              <h3 className="font-semibold text-slate-900">User Management</h3>
              <p className="text-sm text-slate-500">Edit user roles (Participant, Mentor, Admin)</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="rounded-xl border-slate-200 bg-slate-50">
        <h3 className="font-semibold text-slate-700 mb-2">Quick Links</h3>
        <div className="flex flex-wrap gap-2">
          <Button size="small" onClick={() => window.open('/admin/users/user/', '_blank')}>Users</Button>
          <Button size="small" onClick={() => window.open('/admin/courses/course/', '_blank')}>Courses</Button>
          <Button size="small" onClick={() => window.open('/admin/assignments/assignment/', '_blank')}>Assignments</Button>
          <Button size="small" onClick={() => window.open('/admin/gamification/badge/', '_blank')}>Badges</Button>
          <Button size="small" onClick={() => window.open('/admin/payments/paymenttransaction/', '_blank')}>Payments</Button>
        </div>
      </Card>
    </div>
  )
}

export default AdminPage
