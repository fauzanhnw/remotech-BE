import { Avatar } from 'antd'
import { TrophyOutlined, UserOutlined } from '@ant-design/icons'
import type { LeaderboardEntry } from '../types'

interface LeaderboardRowProps {
  entry: LeaderboardEntry
  isCurrentUser?: boolean
}

const rankColors = ['text-amber-500', 'text-slate-400', 'text-amber-700']

const LeaderboardRow = ({ entry, isCurrentUser }: LeaderboardRowProps) => {
  const isTop3 = entry.rank <= 3

  return (
    <div
      className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${
        isCurrentUser ? 'bg-indigo-50/50 ring-1 ring-indigo-200' : 'hover:bg-slate-50'
      }`}
    >
      <div className="flex items-center justify-center w-8 h-8">
        {isTop3 ? (
          <TrophyOutlined className={`text-lg ${rankColors[entry.rank - 1]}`} />
        ) : (
          <span className="text-sm font-semibold text-slate-400">#{entry.rank}</span>
        )}
      </div>

      <Avatar
        size="small"
        icon={<UserOutlined />}
        className={isTop3 ? `bg-white border-2 ${rankColors[entry.rank - 1]}` : 'bg-slate-300'}
      />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-900 truncate">
          {entry.username}
          {isCurrentUser && <span className="text-xs text-indigo-500 ml-1">(You)</span>}
        </p>
      </div>

      <div className="text-xs font-semibold text-violet-600 bg-violet-50 px-2 py-1 rounded-full">
        Lv.{entry.level}
      </div>

      <div className="text-sm font-bold text-slate-900 min-w-[80px] text-right">
        {entry.total_points.toLocaleString()} XP
      </div>
    </div>
  )
}

export default LeaderboardRow
