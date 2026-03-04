// Types cho toàn bộ ứng dụng

export type Level = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string | null;
}

export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  slug: string;
  thumbnail?: string | null;
  duration: number;
  level: Level;
  category?: string | null;
  description?: string | null;
  _count?: { practiceHistory: number };
}

export interface Caption {
  id: string;
  videoId: string;
  startTime: number;
  endTime: number;
  text: string;
  order: number;
}

export interface VideoDetail extends Video {
  captions: Caption[];
}

export type DiffType = 'correct' | 'wrong' | 'missing' | 'extra';

export interface DiffResult {
  type: DiffType;
  word: string;
  expected?: string;
}

export interface CheckAnswerResponse {
  diff: DiffResult[];
  score: number;
  mistakeCount: number;
  correctText: string;
  isPassed: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface AuthResponse {
  user: User;
  token: string;
}
