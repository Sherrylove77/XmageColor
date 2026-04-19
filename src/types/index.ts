export interface User {
  id: string;
  email: string;
  username: string;
  avatarUrl?: string;
  createdAt: Date;
}

export interface Language {
  id: string;
  name: string;
  code: string;
  flagEmoji: string;
  description: string;
  color: string;
}

export interface Course {
  id: string;
  languageId: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  lessonsCount: number;
  duration: number;
  imageUrl?: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  content: any;
  order: number;
}

export interface Word {
  id: string;
  term: string;
  translation: string;
  pronunciation?: string;
  example?: string;
  imageUrl?: string;
}

export interface LearningProgress {
  id: string;
  userId: string;
  courseId?: string;
  completedLessons: number;
  totalWords: number;
  studyMinutes: number;
  lastStudy?: Date;
  currentPath?: any;
  streak: number;
}

export interface Achievement {
  id: string;
  userId: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

export interface CommunityPost {
  id: string;
  userId: string;
  username: string;
  avatarUrl?: string;
  content: string;
  likes: number;
  createdAt: Date;
}
