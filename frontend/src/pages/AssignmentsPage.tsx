import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Card, Button, Tag, Form, Input, message, Modal, Space, List } from 'antd'
import {
  LinkOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
} from '@ant-design/icons'
import { assignmentsService } from '../services/assignments'
import { SkeletonLoader, EmptyState } from '../components'
import dayjs from 'dayjs'
import type { Assignment, Submission } from '../types'

const AssignmentsPage = () => {
  const { id } = useParams<{ id: string }>()
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [loading, setLoading] = useState(true)
  const [submitModal, setSubmitModal] = useState<Assignment | null>(null)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [selectedSubmissions, setSelectedSubmissions] = useState<Submission[]>([])
  const [submissionModal, setSubmissionModal] = useState(false)

  useEffect(() => { document.title = 'Assignments | Remote Challenge' }, [])

  useEffect(() => {
    if (!id) return
    const fetch = async () => {
      try {
        const data = await assignmentsService.list(Number(id))
        setAssignments(data.results || data)
      } catch {
        setAssignments([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleSubmit = async (values: { url: string }) => {
    if (!submitModal) return
    setSubmitLoading(true)
    try {
      await assignmentsService.submit(submitModal.id, values.url)
      message.success('Assignment submitted successfully!')
      setSubmitModal(null)
    } catch {
      message.error('Submission failed')
    } finally {
      setSubmitLoading(false)
    }
  }

  const viewSubmissions = async (assignment: Assignment) => {
    try {
      const data = await assignmentsService.getSubmissions(assignment.id)
      setSelectedSubmissions(data.results || data)
      setSubmissionModal(true)
    } catch {
      message.error('Failed to load submissions')
    }
  }

  const isOverdue = (deadline: string) => dayjs().isAfter(dayjs(deadline))

  if (loading) return <SkeletonLoader rows={4} type="list" />

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Assignments</h1>
        <p className="text-slate-500 text-sm">Submit your practical assignments before the deadline.</p>
      </div>

      {assignments.length === 0 ? (
        <EmptyState
          title="No assignments yet"
          description="There are no assignments for this course."
        />
      ) : (
        <div className="space-y-4">
          {assignments.map((assignment) => {
            const overdue = isOverdue(assignment.deadline)
            return (
              <Card key={assignment.id} className="rounded-xl border-slate-200">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <FileTextOutlined className="text-indigo-500" />
                      <h3 className="font-semibold text-slate-900">{assignment.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600">{assignment.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <Tag icon={<ClockCircleOutlined />} color={overdue ? 'red' : 'blue'}>
                        {overdue ? 'Overdue' : `Due: ${dayjs(assignment.deadline).format('MMM D, YYYY')}`}
                      </Tag>
                      <Tag color="purple">{assignment.max_points} pts</Tag>
                    </div>
                  </div>
                  <Space direction="vertical" size="small">
                    <Button type="primary" onClick={() => setSubmitModal(assignment)} disabled={overdue}>
                      Submit
                    </Button>
                    <Button onClick={() => viewSubmissions(assignment)}>View Submissions</Button>
                  </Space>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <Modal
        title={`Submit: ${submitModal?.title}`}
        open={!!submitModal}
        onCancel={() => setSubmitModal(null)}
        footer={null}
      >
        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="url"
            label="Submission URL"
            rules={[
              { required: true, message: 'Please enter your submission URL' },
              { type: 'url', message: 'Please enter a valid URL' },
            ]}
          >
            <Input prefix={<LinkOutlined />} placeholder="https://linkedin.com/in/your-profile" />
          </Form.Item>
          <p className="text-xs text-slate-400 mb-4">
            Paste the URL of your completed work (LinkedIn profile, Google Doc, CV link, etc.)
          </p>
          <Button type="primary" htmlType="submit" block loading={submitLoading}>
            Submit Assignment
          </Button>
        </Form>
      </Modal>

      <Modal
        title="Submissions"
        open={submissionModal}
        onCancel={() => setSubmissionModal(false)}
        footer={null}
        width={600}
      >
        {selectedSubmissions.length === 0 ? (
          <EmptyState title="No submissions yet" description="No one has submitted this assignment." />
        ) : (
          <List
            dataSource={selectedSubmissions}
            renderItem={(sub) => (
              <List.Item>
                <div className="w-full space-y-1">
                  <div className="flex items-center justify-between">
                    <a href={sub.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 text-sm">
                      {sub.url}
                    </a>
                    <Tag
                      color={sub.status === 'graded' ? 'green' : sub.status === 'overdue' ? 'red' : 'blue'}
                    >
                      {sub.status}
                    </Tag>
                  </div>
                  {sub.score != null && (
                    <p className="text-sm text-slate-600">Score: <strong>{sub.score}</strong></p>
                  )}
                  {sub.feedback && (
                    <p className="text-sm text-slate-500 italic">"{sub.feedback}"</p>
                  )}
                </div>
              </List.Item>
            )}
          />
        )}
      </Modal>
    </div>
  )
}

export default AssignmentsPage
