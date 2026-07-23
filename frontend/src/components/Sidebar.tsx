import { NavLink } from 'react-router-dom'
import { Drawer } from 'antd'
import {
  DashboardOutlined,
  BookOutlined,
  FileTextOutlined,
  TrophyOutlined,
  StarOutlined,
  SettingOutlined,
  MenuOutlined,
} from '@ant-design/icons'
import { useAuth } from '../hooks/useAuth'

interface NavItem {
  label: string
  path: string
  icon: React.ReactNode
  roles: ('participant' | 'mentor' | 'admin')[]
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: <DashboardOutlined />, roles: ['participant', 'mentor', 'admin'] },
  { label: 'Courses', path: '/courses', icon: <BookOutlined />, roles: ['participant', 'mentor', 'admin'] },
  { label: 'Assignments', path: '/courses', icon: <FileTextOutlined />, roles: ['participant', 'mentor'] },
  { label: 'Leaderboard', path: '/courses', icon: <TrophyOutlined />, roles: ['participant', 'mentor'] },
  { label: 'Badges', path: '/profile', icon: <StarOutlined />, roles: ['participant'] },
  { label: 'Settings', path: '/profile', icon: <SettingOutlined />, roles: ['participant', 'mentor', 'admin'] },
]

const MENTOR_ITEMS: NavItem[] = [
  { label: 'Mentor Dashboard', path: '/mentor', icon: <DashboardOutlined />, roles: ['mentor', 'admin'] },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

const SidebarDesktop = ({ collapsed, onToggle }: SidebarProps) => {
  const { hasRole } = useAuth()

  const filteredItems = NAV_ITEMS.filter((item) => hasRole(item.roles))
  const mentorItems = MENTOR_ITEMS.filter((item) => hasRole(item.roles))

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-200 transition-all duration-300 z-30 ${
        collapsed ? 'w-[72px]' : 'w-[260px]'
      }`}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200">
        {!collapsed && (
          <span className="font-bold text-lg text-indigo-600 truncate">Remote Challenge</span>
        )}
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <MenuOutlined />
        </button>
      </div>

      <nav className="py-4 px-3 space-y-1">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}

        {mentorItems.length > 0 && !collapsed && (
          <>
            <div className="pt-4 pb-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3">
                Mentor
              </p>
            </div>
            {mentorItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600 font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </>
        )}
      </nav>
    </aside>
  )
}

const SidebarMobile = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const { hasRole } = useAuth()

  const filteredItems = NAV_ITEMS.filter((item) => hasRole(item.roles))
  const mentorItems = MENTOR_ITEMS.filter((item) => hasRole(item.roles))

  return (
    <Drawer
      title="Remote Challenge"
      placement="left"
      onClose={onClose}
      open={open}
      width={260}
      styles={{ body: { padding: 0 } }}
    >
      <nav className="py-4 px-3 space-y-1">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
        {mentorItems.length > 0 && (
          <>
            <div className="pt-4 pb-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3">
                Mentor
              </p>
            </div>
            {mentorItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600 font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </>
        )}
      </nav>
    </Drawer>
  )
}

export { SidebarDesktop, SidebarMobile }
