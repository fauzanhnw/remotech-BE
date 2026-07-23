import { useState, useEffect } from 'react'
import { Form, Input, Button, message, Tabs, Card, Avatar } from 'antd'
import { UserOutlined, LockOutlined, LinkOutlined } from '@ant-design/icons'
import { authService } from '../services/auth'
import { badgesService } from '../services/badges'
import { BadgeCard, SkeletonLoader, EmptyState } from '../components'
import { useAuth } from '../hooks/useAuth'
import type { Badge } from '../types'
import api from '../services/api'

interface UserBadge {
  id: number
  badge: Badge
  unlocked_at: string
}

interface ProfileData {
  avatar?: string
  bio?: string
  phone?: string
}

const ProfilePage = () => {
  const { user, logout } = useAuth()
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [badges, setBadges] = useState<UserBadge[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [changingPassword, setChangingPassword] = useState(false)

  useEffect(() => { document.title = 'Profile | Remote Challenge' }, [])

  useEffect(() => {
    const fetch = async () => {
      try {
        const [profileData, badgesData] = await Promise.all([
          authService.getProfile(),
          badgesService.getMyBadges(),
        ])
        setProfile(profileData)
        setBadges(badgesData.results || badgesData)
      } catch {
        // ignore
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const handleProfileUpdate = async (values: ProfileData) => {
    setSaving(true)
    try {
      const res = await api.put('/profile/', values)
      setProfile(res.data)
      message.success('Profile updated!')
    } catch {
      message.error('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const handlePasswordChange = async (values: { old_password: string; new_password: string; new_password_confirm: string }) => {
    setChangingPassword(true)
    try {
      await api.post('/profile/change-password/', values)
      message.success('Password changed!')
    } catch {
      message.error('Failed to change password')
    } finally {
      setChangingPassword(false)
    }
  }

  if (loading) return <SkeletonLoader rows={4} type="list" />

  const tabs = [
    {
      key: 'profile',
      label: 'Profile',
      children: (
        <div className="max-w-lg space-y-6">
          <div className="flex items-center gap-4">
            <Avatar size={64} icon={<UserOutlined />} className="bg-indigo-600" />
            <div>
              <h2 className="text-lg font-semibold">{user?.name}</h2>
              <p className="text-slate-500">{user?.email}</p>
              <p className="text-xs text-slate-400 capitalize">Role: {user?.role}</p>
            </div>
          </div>

          <Form layout="vertical" onFinish={handleProfileUpdate} initialValues={{ avatar: profile?.avatar, bio: profile?.bio, phone: profile?.phone }}>
            <Form.Item name="avatar" label="Avatar URL">
              <Input prefix={<LinkOutlined />} placeholder="https://example.com/avatar.jpg" />
            </Form.Item>
            <Form.Item name="bio" label="Bio">
              <Input.TextArea rows={3} placeholder="Tell us about yourself" />
            </Form.Item>
            <Form.Item name="phone" label="Phone">
              <Input placeholder="+628123456789" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={saving}>Save Changes</Button>
            </Form.Item>
          </Form>
        </div>
      ),
    },
    {
      key: 'password',
      label: 'Change Password',
      children: (
        <div className="max-w-lg">
          <Form layout="vertical" onFinish={handlePasswordChange}>
            <Form.Item name="old_password" label="Current Password" rules={[{ required: true }]}>
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>
            <Form.Item name="new_password" label="New Password" rules={[{ required: true, min: 8 }]}>
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>
            <Form.Item
              name="new_password_confirm"
              label="Confirm New Password"
              rules={[
                { required: true },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('new_password') === value) return Promise.resolve()
                    return Promise.reject(new Error('Passwords do not match'))
                  },
                }),
              ]}
            >
              <Input.Password prefix={<LockOutlined />} />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={changingPassword}>Change Password</Button>
            </Form.Item>
          </Form>
        </div>
      ),
    },
    {
      key: 'badges',
      label: `Badges (${badges.length})`,
      children: (
        <div>
          {badges.length === 0 ? (
            <EmptyState title="No badges yet" description="Complete achievements to earn badges!" />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {badges.map((ub) => (
                <BadgeCard
                  key={ub.id}
                  badge={{
                    icon: ub.badge.icon,
                    name: ub.badge.name,
                    description: ub.badge.description,
                    unlocked: true,
                    unlockedAt: ub.unlocked_at,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Account Settings</h1>
        <Button danger onClick={logout}>Sign Out</Button>
      </div>
      <Card className="rounded-xl border-slate-200">
        <Tabs items={tabs} />
      </Card>
    </div>
  )
}

export default ProfilePage
