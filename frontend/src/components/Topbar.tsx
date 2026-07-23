import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Badge,
  Dropdown,
  Avatar,
  Button,
  Switch,
  Space,
} from 'antd'
import {
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuOutlined,
  FireOutlined,
} from '@ant-design/icons'
import { useAuth } from '../hooks/useAuth'

interface TopbarProps {
  onMenuClick: () => void
}

const Topbar = ({ onMenuClick }: TopbarProps) => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [isDark, setIsDark] = useState(false)

  const toggleTheme = (checked: boolean) => {
    setIsDark(checked)
    document.documentElement.classList.toggle('dark', checked)
  }

  const menuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/profile'),
    },
    { type: 'divider' as const },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Sign Out',
      onClick: () => logout(),
    },
  ]

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 lg:hidden"
          aria-label="Toggle menu"
        >
          <MenuOutlined />
        </button>

        <Space size="middle">
          <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
            <span>Level {user?.level || 1}</span>
            <span className="text-indigo-200">|</span>
            <span>{(user?.total_xp || 0).toLocaleString()} XP</span>
          </div>

          <div className="flex items-center gap-1.5 text-amber-500 bg-amber-50 px-3 py-1.5 rounded-full text-sm font-medium">
            <FireOutlined />
            <span>{user?.streak_days || 0} Days</span>
          </div>
        </Space>
      </div>

      <div className="flex items-center gap-3">
        <Switch
          checkedChildren="🌙"
          unCheckedChildren="☀️"
          checked={isDark}
          onChange={toggleTheme}
          className="hidden sm:inline-flex"
        />

        <Badge count={3} size="small">
          <Button type="text" icon={<BellOutlined />} className="text-slate-600 text-lg" />
        </Badge>

        <Dropdown menu={{ items: menuItems }} placement="bottomRight" trigger={['click']}>
          <Avatar
            size="small"
            icon={<UserOutlined />}
            className="cursor-pointer bg-indigo-600"
            style={{ cursor: 'pointer' }}
          >
            {user?.name?.charAt(0)}
          </Avatar>
        </Dropdown>
      </div>
    </header>
  )
}

export default Topbar
