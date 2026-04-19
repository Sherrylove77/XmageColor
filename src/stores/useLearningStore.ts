import { create } from 'zustand';
import { Language, Course, LearningProgress, Word } from '../types';
import { languages, courses, englishWords } from '../data/mockData';

interface LearningState {
  selectedLanguage: Language | null;
  selectedCourse: Course | null;
  progress: LearningProgress | null;
  learnedWords: Word[];
  currentWordIndex: number;
  setSelectedLanguage: (language: Language) => void;
  setSelectedCourse: (course: Course) => void;
  addLearnedWord: (word: Word) => void;
  incrementWordIndex: () => void;
  updateProgress: (minutes: number, words: number) => void;
  getLanguages: () => Language[];
  getCourses: (languageId: string) => Course[];
  getWords: () => Word[];
}

export const useLearningStore = create<LearningState>((set, get) => ({
  selectedLanguage: languages[0],
  selectedCourse: null,
  progress: {
    id: 'progress-1',
    userId: 'user-1',
    completedLessons: 5,
    totalWords: 42,
    studyMinutes: 180,
    streak: 7,
  },
  learnedWords: [],
  currentWordIndex: 0,
  setSelectedLanguage: (language: Language) => set({ selectedLanguage: language }),
  setSelectedCourse: (course: Course) => set({ selectedCourse: course }),
  addLearnedWord: (word: Word) => set((state) => ({ 
    learnedWords: [...state.learnedWords, word] 
  })),
  incrementWordIndex: () => set((state) => ({ 
    currentWordIndex: state.currentWordIndex + 1 
  })),
  updateProgress: (minutes: number, words: number) => set((state) => ({
    progress: state.progress ? {
      ...state.progress,
      studyMinutes: state.progress.studyMinutes + minutes,
      totalWords: state.progress.totalWords + words,
      lastStudy: new Date(),
    } : null,
  })),
  getLanguages: () => languages,
  getCourses: (languageId: string) => courses.filter(c => c.languageId === languageId),
  getWords: () => englishWords, // 默认返回英语单词，实际应该根据语言选择
}));
