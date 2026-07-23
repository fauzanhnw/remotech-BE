import { useState, useEffect } from 'react'
import { Tabs, Table, Button, Modal, Form, Input, InputNumber, DatePicker, Select, message, Tag, Card, Statistic, Row, Col, Popconfirm, Space, Switch } from 'antd'
import { PlusOutlined, BookOutlined, TeamOutlined, FileTextOutlined, EditOutlined, DeleteOutlined, FolderOutlined } from '@ant-design/icons'
import { coursesService } from '../services/courses'
import { assignmentsService } from '../services/assignments'
import { SkeletonLoader } from '../components'
import dayjs from 'dayjs'
import type { Course, Assignment, Category } from '../types'

const MentorDashboardPage = () => {
  const [courses, setCourses] = useState<Course[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [enrolledStudents, setEnrolledStudents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('courses')

  const [courseModal, setCourseModal] = useState(false)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [courseForm] = Form.useForm()
  const [courseSaving, setCourseSaving] = useState(false)

  const [selectedCourse, setSelectedCourse] = useState<number | null>(null)

  const [assignModal, setAssignModal] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null)
  const [assignForm] = Form.useForm()

  const [moduleCourse, setModuleCourse] = useState<number | null>(null)
  const [moduleCategories, setModuleCategories] = useState<any[]>([])
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null)
  const [modules, setModules] = useState<any[]>([])
  const [expandedModule, setExpandedModule] = useState<number | null>(null)
  const [contents, setContents] = useState<any[]>([])
  const [catModal, setCatModal] = useState(false)
  const [editingCat, setEditingCat] = useState<any>(null)
  const [catForm] = Form.useForm()
  const [moduleModal, setModuleModal] = useState(false)
  const [editingMod, setEditingMod] = useState<any>(null)
  const [moduleForm] = Form.useForm()
  const [contentModal, setContentModal] = useState(false)
  const [editingContent, setEditingContent] = useState<any>(null)
  const [contentForm] = Form.useForm()

  useEffect(() => { document.title = 'Mentor Dashboard | Remote Challenge' }, [])

  const fetchCourses = async () => {
    try {
      const [coursesData, categoriesData, enrollmentsData] = await Promise.all([
        coursesService.getMyCourses(),
        coursesService.getCategories(),
        coursesService.getMyEnrollments(),
      ])
      setCourses(coursesData.results || coursesData)
      setCategories(categoriesData.results || categoriesData)
      setEnrolledStudents(enrollmentsData.results || enrollmentsData)
    } catch { /* ignore */ }
  }

  useEffect(() => {
    const init = async () => {
      setLoading(true)
      await fetchCourses()
      setLoading(false)
    }
    init()
  }, [])

  const loadAssignments = async (courseId: number) => {
    try {
      const data = await assignmentsService.list(courseId)
      setAssignments(data.results || data)
    } catch { setAssignments([]) }
  }

  // --- Course CRUD ---
  const openCourseCreate = () => {
    setEditingCourse(null)
    courseForm.resetFields()
    setCourseModal(true)
  }

  const openCourseEdit = (course: Course) => {
    setEditingCourse(course)
    courseForm.setFieldsValue({
      title: course.title,
      slug: course.slug,
      description: course.description,
      category: course.category?.id,
      price: Number(course.price),
      thumbnail: course.thumbnail,
      is_published: course.is_published,
    })
    setCourseModal(true)
  }

  const handleCourseSave = async (values: any) => {
    setCourseSaving(true)
    try {
      if (editingCourse) {
        await coursesService.update(editingCourse.slug, values)
        message.success('Course updated!')
      } else {
        await coursesService.create(values)
        message.success('Course created!')
      }
      setCourseModal(false)
      courseForm.resetFields()
      await fetchCourses()
    } catch { message.error('Failed to save course') }
    finally { setCourseSaving(false) }
  }

  const handleCourseDelete = async (slug: string) => {
    try {
      await coursesService.delete(slug)
      message.success('Course deleted')
      await fetchCourses()
    } catch { message.error('Failed to delete course') }
  }

  // --- Module Management ---
  const loadModuleCategories = async (courseId: number) => {
    try {
      const data = await coursesService.getModuleCategories(courseId)
      setModuleCategories(data.results || data)
    } catch { setModuleCategories([]) }
  }

  const loadModules = async (categoryId: number) => {
    try {
      const data = await coursesService.getModules(categoryId)
      setModules(data.results || data)
    } catch { setModules([]) }
  }

  const loadContents = async (moduleId: number) => {
    try {
      const data = await coursesService.getContents(moduleId)
      setContents(data.results || data)
    } catch { setContents([]) }
  }

  const toggleCategory = (id: number) => {
    if (expandedCategory === id) { setExpandedCategory(null); setModules([]); return }
    setExpandedCategory(id)
    setExpandedModule(null)
    setContents([])
    loadModules(id)
  }

  const toggleModule = (id: number) => {
    if (expandedModule === id) { setExpandedModule(null); setContents([]); return }
    setExpandedModule(id)
    loadContents(id)
  }

  const openCatModal = (cat?: any) => {
    setEditingCat(cat || null)
    catForm.setFieldsValue(cat || { title: '', order: 0 })
    setCatModal(true)
  }

  const handleCatSave = async (values: any) => {
    if (!moduleCourse) return
    try {
      if (editingCat) {
        await coursesService.updateModuleCategory(editingCat.id, values)
      } else {
        await coursesService.createModuleCategory(moduleCourse, values)
      }
      message.success('Category saved')
      setCatModal(false)
      catForm.resetFields()
      await loadModuleCategories(moduleCourse)
    } catch { message.error('Failed to save category') }
  }

  const handleCatDelete = async (id: number) => {
    try {
      await coursesService.deleteModuleCategory(id)
      message.success('Category deleted')
      if (moduleCourse) await loadModuleCategories(moduleCourse)
    } catch { message.error('Failed to delete category') }
  }

  const openModuleModal = (mod?: any) => {
    setEditingMod(mod || null)
    moduleForm.setFieldsValue(mod || { title: '', order: 0 })
    setModuleModal(true)
  }

  const handleModuleSave = async (values: any) => {
    if (!expandedCategory) return
    try {
      if (editingMod) {
        await coursesService.updateModule(editingMod.id, values)
      } else {
        await coursesService.createModule(expandedCategory, values)
      }
      message.success('Module saved')
      setModuleModal(false)
      moduleForm.resetFields()
      await loadModules(expandedCategory)
    } catch { message.error('Failed to save module') }
  }

  const handleModuleDelete = async (id: number) => {
    try {
      await coursesService.deleteModule(id)
      message.success('Module deleted')
      if (expandedCategory) await loadModules(expandedCategory)
    } catch { message.error('Failed to delete module') }
  }

  const openContentModal = (content?: any) => {
    setEditingContent(content || null)
    contentForm.setFieldsValue(content || { content_type: 'text', title: '', body: '', url: '', order: 0 })
    setContentModal(true)
  }

  const handleContentSave = async (values: any) => {
    if (!expandedModule) return
    try {
      if (editingContent) {
        await coursesService.updateContent(editingContent.id, values)
      } else {
        await coursesService.createContent(expandedModule, values)
      }
      message.success('Content saved')
      setContentModal(false)
      contentForm.resetFields()
      await loadContents(expandedModule)
    } catch { message.error('Failed to save content') }
  }

  const handleContentDelete = async (id: number) => {
    try {
      await coursesService.deleteContent(id)
      message.success('Content deleted')
      if (expandedModule) await loadContents(expandedModule)
    } catch { message.error('Failed to delete content') }
  }

  // --- Assignment CRUD ---
  const openAssignCreate = () => {
    setEditingAssignment(null)
    assignForm.resetFields()
    setAssignModal(true)
  }

  const openAssignEdit = (assignment: Assignment) => {
    setEditingAssignment(assignment)
    assignForm.setFieldsValue({
      title: assignment.title,
      description: assignment.description,
      max_points: assignment.max_points,
      deadline: dayjs(assignment.deadline),
    })
    setAssignModal(true)
  }

  const handleAssignSave = async (values: any) => {
    if (!selectedCourse) { message.error('Select a course first'); return }
    try {
      if (editingAssignment) {
        await assignmentsService.update(editingAssignment.id, values)
        message.success('Assignment updated!')
      } else {
        await assignmentsService.create(selectedCourse, {
          title: values.title,
          description: values.description,
          deadline: values.deadline.toISOString(),
          max_points: values.max_points,
        })
        message.success('Assignment created!')
      }
      setAssignModal(false)
      assignForm.resetFields()
      loadAssignments(selectedCourse)
    } catch { message.error('Failed to save assignment') }
  }

  // --- Render ---
  const courseColumns = [
    { title: 'Title', dataIndex: 'title', key: 'title' },
    { title: 'Price', dataIndex: 'price', key: 'price', render: (v: number) => v === 0 ? 'Free' : `Rp${Number(v).toLocaleString()}` },
    { title: 'Published', dataIndex: 'is_published', key: 'published', render: (v: boolean) => <Tag color={v ? 'green' : 'orange'}>{v ? 'Yes' : 'No'}</Tag> },
    { title: 'Students', key: 'students', render: (_: any, r: Course) => <span>{enrolledStudents.filter((e: any) => e.course?.id === r.id).length}</span> },
    {
      title: 'Actions', key: 'actions',
      render: (_: any, record: Course) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openCourseEdit(record)}>Edit</Button>
          <Popconfirm title="Delete this course?" onConfirm={() => handleCourseDelete(record.slug)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  const assignmentColumns = [
    { title: 'Title', dataIndex: 'title', key: 'title' },
    { title: 'Max Points', dataIndex: 'max_points', key: 'max_points' },
    { title: 'Deadline', dataIndex: 'deadline', key: 'deadline', render: (v: string) => dayjs(v).format('MMM D, YYYY') },
    {
      title: 'Actions', key: 'actions',
      render: (_: any, record: Assignment) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openAssignEdit(record)}>Edit</Button>
          <Popconfirm title="Delete this assignment?" onConfirm={async () => {
            try {
              await assignmentsService.delete(record.id)
              message.success('Assignment deleted')
              if (selectedCourse) loadAssignments(selectedCourse)
            } catch { message.error('Failed to delete') }
          }}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  if (loading) return <SkeletonLoader rows={6} type="table" />

  const tabs = [
    {
      key: 'courses',
      label: <span><BookOutlined /> Courses ({courses.length})</span>,
      children: (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-500 text-sm">Your courses</span>
            <Button type="primary" icon={<PlusOutlined />} onClick={openCourseCreate}>Create Course</Button>
          </div>
          <Table columns={courseColumns} dataSource={courses} rowKey="id" className="bg-white rounded-xl" />
        </div>
      ),
    },
    {
      key: 'modules',
      label: <span><FolderOutlined /> Modules</span>,
      children: (
        <div className="space-y-4">
          <Select
            placeholder="Select a course to manage modules"
            className="w-full max-w-md"
            showSearch
            optionFilterProp="label"
            value={moduleCourse}
            onChange={(val) => { setModuleCourse(val); setExpandedCategory(null); setExpandedModule(null); setModules([]); setContents([]); if (val) loadModuleCategories(val) }}
            options={courses.map(c => ({ label: c.title, value: c.id }))}
          />

          {moduleCourse && (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-700">Module Categories</span>
                <Button size="small" type="primary" icon={<PlusOutlined />} onClick={() => openCatModal()}>Add Category</Button>
              </div>
              {moduleCategories.length === 0 && <p className="text-slate-400 text-sm">No module categories yet.</p>}
              {moduleCategories.map((mc: any) => (
                <div key={mc.id} className="bg-white rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-slate-50" onClick={() => toggleCategory(mc.id)}>
                    <span className="font-medium">{mc.title} <span className="text-slate-400 text-sm">(order: {mc.order})</span></span>
                    <Space>
                      <Button size="small" icon={<EditOutlined />} onClick={(e) => { e.stopPropagation(); openCatModal(mc) }} />
                      <Popconfirm title="Delete this category?" onConfirm={() => handleCatDelete(mc.id)}>
                        <Button size="small" danger icon={<DeleteOutlined />} onClick={(e) => e.stopPropagation()} />
                      </Popconfirm>
                    </Space>
                  </div>
                  {expandedCategory === mc.id && (
                    <div className="border-t border-slate-100 px-4 py-3 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-slate-600">Modules</span>
                        <Button size="small" icon={<PlusOutlined />} onClick={() => openModuleModal()}>Add Module</Button>
                      </div>
                      {modules.length === 0 && <p className="text-slate-400 text-sm">No modules yet.</p>}
                      {modules.map((mod: any) => (
                        <div key={mod.id} className="border border-slate-100 rounded-lg">
                          <div className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-slate-50" onClick={() => toggleModule(mod.id)}>
                            <span className="text-sm">{mod.title} <span className="text-slate-400">(order: {mod.order})</span></span>
                            <Space>
                              <Button size="small" icon={<EditOutlined />} onClick={(e) => { e.stopPropagation(); openModuleModal(mod) }} />
                              <Popconfirm title="Delete this module?" onConfirm={() => handleModuleDelete(mod.id)}>
                                <Button size="small" danger icon={<DeleteOutlined />} onClick={(e) => e.stopPropagation()} />
                              </Popconfirm>
                            </Space>
                          </div>
                          {expandedModule === mod.id && (
                            <div className="border-t border-slate-100 px-3 py-2 space-y-1">
                              <div className="flex justify-between items-center">
                                <span className="text-xs font-medium text-slate-500">Content</span>
                                <Button size="small" icon={<PlusOutlined />} onClick={() => openContentModal()}>Add Content</Button>
                              </div>
                              {contents.length === 0 && <p className="text-slate-400 text-xs">No content yet.</p>}
                              {contents.map((c: any) => (
                                <div key={c.id} className="flex items-center justify-between px-2 py-1 bg-slate-50 rounded">
                                  <span className="text-xs">{c.title} <Tag className="text-xs">{c.content_type}</Tag></span>
                                  <Space>
                                    <Button size="small" icon={<EditOutlined />} onClick={() => openContentModal(c)} />
                                    <Popconfirm title="Delete?" onConfirm={() => handleContentDelete(c.id)}>
                                      <Button size="small" danger icon={<DeleteOutlined />} />
                                    </Popconfirm>
                                  </Space>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'assignments',
      label: <span><FileTextOutlined /> Assignments</span>,
      children: (
        <div className="space-y-4">
          <Select
            placeholder="Select a course"
            className="w-full max-w-md"
            showSearch
            optionFilterProp="label"
            value={selectedCourse}
            onChange={(val) => { setSelectedCourse(val); if (val) loadAssignments(val); else setAssignments([]) }}
            options={courses.map(c => ({ label: c.title, value: c.id }))}
          />
          {selectedCourse && (
            <>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-sm">{assignments.length} assignments</span>
                <Button type="primary" icon={<PlusOutlined />} onClick={openAssignCreate}>New Assignment</Button>
              </div>
              <Table columns={assignmentColumns} dataSource={assignments} rowKey="id" className="bg-white rounded-xl" />
            </>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Mentor Dashboard</h1>
        <p className="text-slate-500 text-sm">Manage courses, modules, assignments, and participants.</p>
      </div>

      <Row gutter={16}>
        <Col span={8}><Card><Statistic title="Your Courses" value={courses.length} prefix={<BookOutlined />} /></Card></Col>
        <Col span={8}><Card><Statistic title="Enrolled Students" value={enrolledStudents.length} prefix={<TeamOutlined />} /></Card></Col>
        <Col span={8}><Card><Statistic title="Assignments" value={assignments.length} prefix={<FileTextOutlined />} /></Card></Col>
      </Row>

      <Card className="rounded-xl border-slate-200">
        <Tabs activeKey={activeTab} onChange={(k) => { setActiveTab(k); if (k === 'assignments' && selectedCourse) loadAssignments(selectedCourse) }} items={tabs} />
      </Card>

      {/* Course Modal */}
      <Modal title={editingCourse ? 'Edit Course' : 'Create Course'} open={courseModal} onCancel={() => setCourseModal(false)} onOk={() => courseForm.submit()} confirmLoading={courseSaving} width={600}>
        <Form form={courseForm} layout="vertical" onFinish={handleCourseSave}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="slug" label="Slug" rules={[{ required: true }]}>
            <Input placeholder="my-course-slug" />
          </Form.Item>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="category" label="Category">
            <Select allowClear placeholder="Select category" options={categories.map(c => ({ label: c.name, value: c.id }))} />
          </Form.Item>
          <Form.Item name="price" label="Price (0 = Free)">
            <InputNumber min={0} className="w-full" />
          </Form.Item>
          <Form.Item name="thumbnail" label="Thumbnail URL">
            <Input placeholder="https://..." />
          </Form.Item>
          <Form.Item name="is_published" label="Published" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>

      {/* Module Category Modal */}
      <Modal title={editingCat ? 'Edit Category' : 'Add Category'} open={catModal} onCancel={() => setCatModal(false)} onOk={() => catForm.submit()}>
        <Form form={catForm} layout="vertical" onFinish={handleCatSave}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="order" label="Order">
            <InputNumber min={0} className="w-full" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Module Modal */}
      <Modal title={editingMod ? 'Edit Module' : 'Add Module'} open={moduleModal} onCancel={() => setModuleModal(false)} onOk={() => moduleForm.submit()}>
        <Form form={moduleForm} layout="vertical" onFinish={handleModuleSave}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="order" label="Order">
            <InputNumber min={0} className="w-full" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Content Modal */}
      <Modal title={editingContent ? 'Edit Content' : 'Add Content'} open={contentModal} onCancel={() => setContentModal(false)} onOk={() => contentForm.submit()} width={600}>
        <Form form={contentForm} layout="vertical" onFinish={handleContentSave}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="content_type" label="Type" rules={[{ required: true }]}>
            <Select options={[
              { label: 'Text', value: 'text' },
              { label: 'Video', value: 'video' },
              { label: 'Link', value: 'link' },
              { label: 'File', value: 'file' },
            ]} />
          </Form.Item>
          <Form.Item name="body" label="Body (for text type)">
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item name="url" label="URL (for video/link/file type)">
            <Input placeholder="https://..." />
          </Form.Item>
          <Form.Item name="order" label="Order">
            <InputNumber min={0} className="w-full" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Assignment Modal */}
      <Modal title={editingAssignment ? 'Edit Assignment' : 'Create Assignment'} open={assignModal} onCancel={() => { setAssignModal(false); assignForm.resetFields() }} onOk={() => assignForm.submit()}>
        <Form form={assignForm} layout="vertical" onFinish={handleAssignSave}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="max_points" label="Max Points" rules={[{ required: true }]}>
            <InputNumber min={1} className="w-full" defaultValue={100} />
          </Form.Item>
          <Form.Item name="deadline" label="Deadline" rules={[{ required: true }]}>
            <DatePicker className="w-full" showTime />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default MentorDashboardPage
