export interface User {
  id: string;
  email: string;
  name: string;
  surname: string;
  english?: string | null;
}

export interface GetCurrentUserResponse {
  getUserById: User;
}

export interface StatsData {
  completedLessons: number;
  streakDays: number;
  learnedWords: number;
}

