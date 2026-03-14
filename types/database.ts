export type Role = 'user' | 'admin'
export type Difficulty = 'Easy' | 'Medium' | 'Hard'
export type Category = 'SQL Injection' | 'XSS' | 'CSRF' | 'File Upload' | 'Command Injection'
export type SubmissionStatus = 'correct' | 'incorrect'

export interface Profile {
  id: string
  username: string
  bio: string
  points: number
  role: Role
  created_at: string
}

export interface Lab {
  id: string
  title: string
  description: string
  difficulty: Difficulty
  category: Category
  points: number
  flag_hash: string
  docker_image: string | null
  is_active: boolean
  created_at: string
}

export interface Submission {
  id: string
  user_id: string
  lab_id: string
  submitted_flag: string
  status: SubmissionStatus
  created_at: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  created_at: string
}

export interface UserAchievement {
  user_id: string
  achievement_id: string
  earned_at: string
}

export interface Hint {
  id: string
  lab_id: string
  content: string
  cost: number
  order_num: number
  created_at: string
}

export interface UserHint {
  user_id: string
  hint_id: string
  purchased_at: string
}

export interface Writeup {
  id: string
  user_id: string
  lab_id: string
  content: string
  created_at: string
}
