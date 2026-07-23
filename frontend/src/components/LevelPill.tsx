import { Progress, Tooltip } from 'antd'

interface BadgeDisplayProps {
  icon: string
  name: string
  description: string
  unlocked: boolean
  unlockedAt?: string
}

interface LevelPillProps {
  level: number
  currentXp: number
  nextLevelXp: number
}

interface BadgeCardProps {
  badge: BadgeDisplayProps
}

const LevelPill = ({ level, currentXp, nextLevelXp }: LevelPillProps) => {
  const percent = Math.min(Math.round((currentXp / nextLevelXp) * 100), 100)

  return (
    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
      <span>Lv.{level}</span>
      <span className="text-indigo-200">|</span>
      <span className="text-xs">{currentXp.toLocaleString()} XP</span>
      <div className="w-16">
        <Progress
          percent={percent}
          size="small"
          strokeColor="#ffffff"
          trailColor="rgba(255,255,255,0.3)"
          showInfo={false}
        />
      </div>
    </div>
  )
}

const BadgeCard = ({ badge }: BadgeCardProps) => {
  return (
    <Tooltip title={badge.description}>
      <div
        className={`relative flex flex-col items-center p-3 rounded-xl transition-all ${
          badge.unlocked
            ? 'bg-white border border-slate-200 hover:scale-105 cursor-pointer'
            : 'grayscale opacity-50'
        }`}
      >
        <span className="text-3xl mb-1">{badge.icon}</span>
        <span className="text-xs font-medium text-slate-700 text-center">{badge.name}</span>
        {!badge.unlocked && (
          <span className="absolute top-1 right-1 text-slate-400 text-xs">🔒</span>
        )}
      </div>
    </Tooltip>
  )
}

export { LevelPill, BadgeCard }
export type { BadgeDisplayProps, LevelPillProps, BadgeCardProps }
