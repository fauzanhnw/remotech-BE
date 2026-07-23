import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Progress, message } from 'antd'
import {
  CheckCircleOutlined,
  PlayCircleOutlined,
  MenuOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  LinkOutlined,
} from '@ant-design/icons'
import { coursesService } from '../services/courses'
import { SkeletonLoader } from '../components'
import type { CourseDetail, Module, ModuleContent } from '../types'

const contentIcon: Record<string, React.ReactNode> = {
  text: <FileTextOutlined />,
  video: <VideoCameraOutlined />,
  link: <LinkOutlined />,
}

const LearningWorkspacePage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [selectedModule, setSelectedModule] = useState<Module | null>(null)
  const [loading, setLoading] = useState(true)
  const [completedIds, setCompletedIds] = useState<Set<number>>(new Set())
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => { document.title = 'Learning | Remote Challenge' }, [])

  useEffect(() => {
    if (!id) return
    const fetch = async () => {
      try {
        const data = await coursesService.getBySlug(id)
        setCourse(data)
        document.title = `${data.title} | Remote Challenge`
        if (data.module_categories?.[0]?.modules?.[0]) {
          setSelectedModule(data.module_categories[0].modules[0])
        }
      } catch {
        message.error('Course not found')
        navigate('/courses')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id, navigate])

  const handleModuleClick = (mod: Module) => {
    setSelectedModule(mod)
    setSidebarOpen(false)
  }

  const markComplete = async () => {
    if (!selectedModule || !course) return
    const newCompleted = new Set(completedIds)
    newCompleted.add(selectedModule.id)
    setCompletedIds(newCompleted)

    const total = course.module_categories.reduce((s, mc) => s + mc.modules.length, 0)
    const percent = Math.round((newCompleted.size / total) * 100)
    try {
      await coursesService.updateProgress(course.id, { progress_percent: percent })
      message.success('Module completed!')
    } catch {
      // silent
    }
  }

  const totalModules = course?.module_categories?.reduce((s, mc) => s + mc.modules.length, 0) || 0
  const progressPercent = totalModules > 0 ? Math.round((completedIds.size / totalModules) * 100) : 0

  if (loading) return <SkeletonLoader rows={8} type="list" />
  if (!course || !selectedModule) return null

  return (
    <div className="flex gap-0 -m-4 lg:-m-6 min-h-[calc(100vh-4rem)]">
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed bottom-4 right-4 z-50 bg-indigo-600 text-white p-3 rounded-full shadow-lg"
        aria-label="Toggle module list"
      >
        <MenuOutlined />
      </button>

      {/* Module sidebar */}
      <div
        className={`${
          sidebarOpen ? 'fixed inset-0 z-40' : 'hidden'
        } lg:relative lg:block lg:w-72 flex-shrink-0 bg-white border-r border-slate-200 overflow-y-auto`}
      >
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 bg-black/30" onClick={() => setSidebarOpen(false)} />
        )}
        <div className={`${sidebarOpen ? 'relative z-50' : ''} p-4 space-y-6 h-full bg-white`}>
          <div>
            <Progress percent={progressPercent} size="small" strokeColor="#4F46E5" />
            <p className="text-xs text-slate-400 mt-1">{completedIds.size} of {totalModules} completed</p>
          </div>

          {course.module_categories?.map((mc) => (
            <div key={mc.id}>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{mc.title}</p>
              <div className="space-y-1">
                {mc.modules.map((mod) => {
                  const done = completedIds.has(mod.id)
                  const active = selectedModule?.id === mod.id
                  return (
                    <button
                      key={mod.id}
                      onClick={() => handleModuleClick(mod)}
                      className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        active
                          ? 'bg-indigo-50 text-indigo-600 font-semibold'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {done ? (
                        <CheckCircleOutlined className="text-emerald-500" />
                      ) : active ? (
                        <PlayCircleOutlined className="text-indigo-500" />
                      ) : (
                        <PlayCircleOutlined className="text-slate-300" />
                      )}
                      <span className="truncate">{mod.title}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 p-4 lg:p-8 overflow-y-auto">
        <div className="max-w-3xl mx-auto space-y-6">
          <div>
            <h1 className="text-xl font-bold text-slate-900">{selectedModule.title}</h1>
            <p className="text-sm text-slate-400 mt-1">{course.title}</p>
          </div>

          {selectedModule.contents?.map((content: ModuleContent) => (
            <div key={content.id} className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-indigo-600 font-medium">
                {contentIcon[content.content_type] || <FileTextOutlined />}
                <span>{content.title}</span>
              </div>

              {content.content_type === 'text' && (
                <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {content.body}
                </div>
              )}

              {content.content_type === 'link' && content.url && (
                <a href={content.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline">
                  {content.url}
                </a>
              )}

              {content.content_type === 'video' && content.url && (
                <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center">
                  <VideoCameraOutlined className="text-4xl text-slate-300" />
                  <a href={content.url} target="_blank" rel="noopener noreferrer" className="ml-2 text-indigo-600">
                    Watch video
                  </a>
                </div>
              )}
            </div>
          ))}

          <div className="flex justify-between pt-4">
            <Button onClick={() => navigate(`/courses/${course.slug}/assignments`)}>
              View Assignments
            </Button>
            <Button type="primary" onClick={markComplete}>
              Mark as Complete
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LearningWorkspacePage
