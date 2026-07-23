import { Skeleton, Button, Empty } from 'antd'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: ReactNode
  title?: string
  description?: string
  actionText?: string
  onAction?: () => void
}

interface SkeletonLoaderProps {
  rows?: number
  type?: 'card' | 'table' | 'list'
}

const EmptyState = ({
  icon,
  title = 'No data available',
  description = 'There is nothing to display yet.',
  actionText,
  onAction,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Empty
        image={icon || Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <div className="text-center">
            <p className="text-base font-medium text-slate-700">{title}</p>
            <p className="text-sm text-slate-400 mt-1">{description}</p>
          </div>
        }
      >
        {actionText && onAction && (
          <Button type="primary" onClick={onAction}>
            {actionText}
          </Button>
        )}
      </Empty>
    </div>
  )
}

const SkeletonLoader = ({ rows = 3, type = 'card' }: SkeletonLoaderProps) => {
  if (type === 'table') {
    return (
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} active paragraph={{ rows: 1 }} title={{ width: '60%' }} />
        ))}
      </div>
    )
  }

  if (type === 'list') {
    return (
      <div className="space-y-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton.Avatar active size="large" />
            <div className="flex-1">
              <Skeleton active paragraph={{ rows: 1 }} title={{ width: '40%' }} />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="bg-white rounded-xl border border-slate-200 p-5">
          <Skeleton active paragraph={{ rows: 2 }} />
        </div>
      ))}
    </div>
  )
}

export { EmptyState, SkeletonLoader }
