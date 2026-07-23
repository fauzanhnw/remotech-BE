import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { coursesService } from '../services/courses'
import { LeaderboardRow, SkeletonLoader, EmptyState } from '../components'
import { useAuth } from '../hooks/useAuth'
import type { LeaderboardEntry } from '../types'

const LeaderboardPage = () => {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { document.title = 'Leaderboard | Remote Challenge' }, [])

  useEffect(() => {
    if (!id) return
    const fetch = async () => {
      try {
        const data = await coursesService.getLeaderboard(Number(id))
        setEntries(data.results || data)
      } catch {
        setEntries([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  if (loading) return <SkeletonLoader rows={5} type="list" />

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Leaderboard</h1>
        <p className="text-slate-500 text-sm">Course rankings based on total points.</p>
      </div>

      {/* Top 3 Podium */}
      {entries.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 items-end">
          {[1, 0, 2].map((i) => {
            const e = entries[i]
            if (!e) return null
            const medals = ['🥇', '🥈', '🥉']
            const heights = ['h-24', 'h-20', 'h-16']
            const colors = ['bg-amber-100 border-amber-400', 'bg-slate-100 border-slate-400', 'bg-amber-100 border-amber-700']
            return (
              <div key={e.id} className="text-center">
                <div className="text-2xl mb-1">{medals[i]}</div>
                <div className="text-sm font-semibold truncate">{e.username}</div>
                <div className={`${heights[i]} ${colors[i]} border-2 rounded-t-xl flex items-center justify-center mt-2`}>
                  <div>
                    <div className="font-bold text-lg">{e.total_points.toLocaleString()}</div>
                    <div className="text-xs">XP</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Rankings */}
      <div className="space-y-1">
        {entries.length === 0 ? (
          <EmptyState title="No rankings yet" description="Be the first to earn points!" />
        ) : (
          entries.map((entry) => (
            <LeaderboardRow
              key={entry.id}
              entry={entry}
              isCurrentUser={user?.name === entry.username}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default LeaderboardPage
