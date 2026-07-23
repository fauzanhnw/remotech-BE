export interface User {
  id: number;
  email: string;
  name: string;
  role: 'participant' | 'mentor' | 'admin';
  avatar?: string;
  total_xp: number;
  level: number;
  streak_days: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: Category;
  instructor_name: string;
  price: number;
  thumbnail?: string;
  is_published: boolean;
}

export interface ModuleContent {
  id: number;
  content_type: 'text' | 'video' | 'link' | 'file';
  title: string;
  body: string;
  url?: string;
  order: number;
}

export interface Module {
  id: number;
  title: string;
  order: number;
  contents: ModuleContent[];
}

export interface ModuleCategory {
  id: number;
  title: string;
  order: number;
  modules: Module[];
}

export interface CourseDetail extends Course {
  module_categories: ModuleCategory[];
  created_at: string;
  updated_at: string;
}

export interface Assignment {
  id: number;
  course_id: number;
  title: string;
  description: string;
  deadline: string;
  max_points: number;
  created_by: number;
  created_at: string;
}

export interface Submission {
  id: number;
  assignment_id: number;
  user_id: number;
  url: string;
  status: 'submitted' | 'graded' | 'overdue';
  score?: number;
  feedback?: string;
  submitted_at: string;
}

export interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlocked_at?: string;
}

export interface LeaderboardEntry {
  id: number;
  username: string;
  total_points: number;
  rank: number;
  level: number;
}
