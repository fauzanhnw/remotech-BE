import { Routes, Route } from 'react-router-dom'
import { MainLayout } from './components'
import {
  LandingPage,
  LoginPage,
  RegisterPage,
  DashboardPage,
  CourseCatalogPage,
  CourseDetailPage,
  LearningWorkspacePage,
  AssignmentsPage,
  LeaderboardPage,
  ProfilePage,
  MentorDashboardPage,
  AdminPage,
} from './pages'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/courses" element={<CourseCatalogPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
        <Route path="/courses/:id/learn" element={<LearningWorkspacePage />} />
        <Route path="/courses/:id/assignments" element={<AssignmentsPage />} />
        <Route path="/courses/:id/leaderboard" element={<LeaderboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/mentor" element={<MentorDashboardPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Route>
    </Routes>
  )
}

export default App
