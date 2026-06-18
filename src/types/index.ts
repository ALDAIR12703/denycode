
export interface User {
  id: string;
  name: string;
  email: string;
  progress: UserProgress;
  completedLessons: string[];
  unlockedFeatures: string[];
}

export interface UserProgress {
  currentModule: string;
  currentLesson: string;
  completedExercises: string[];
  totalScore: number;
}

export interface Lesson {
  id: string;
  title: string;
  module: string;
  description: string;
  content: string;
  code: string;
  language: 'logic' | 'javascript' | 'php' | 'python';
  exercises: Exercise[];
  isLocked: boolean;
  prerequisites: string[];
  videoUrl?: string;
  hasPortugolExercise?: boolean;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  starterCode: string;
  expectedOutput: string;
  hints: string[];
  testCases: TestCase[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

// Social feed types
export interface Author {
  id: string | number;
  name: string;
  email: string;
  // Opcional: identificar se é perfil de empresa
  type?: 'user' | 'company';
  isCompany?: boolean;
}

export interface Reaction {
  emoji: string; // like, love, etc.
  count: number;
  userIds: (string | number)[];
}

export interface Comment {
  id: string | number;
  content: string;
  created_at: string;
  author: Author;
  replies: Comment[];
  reactions: Reaction[];
  codeSnippet?: string;
  codeLanguage?: string;
  replyToCommentId?: string | number;
  replyToAuthorName?: string;
  replyToExcerpt?: string;
}

export interface Post {
  id: string | number;
  content: string;
  video_url?: string;
  // URLs opcionais retornadas pelo backend para mídia enviada (upload)
  media_url?: string;
  file_url?: string;
  likes: number;
  likedBy: (string | number)[];
  reactions: Reaction[];
  comments: Comment[];
  shares_count?: number;
  created_at: string;
  author: Author;
  postType?: 'standard' | 'achievement' | 'code' | 'solution' | 'question' | 'team';
  codeSnippet?: string;
  codeLanguage?: string;
  collaborationMode?: boolean;
}
