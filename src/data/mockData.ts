import { Language, Course, Word, Achievement, CommunityPost } from '../types';

export const languages: Language[] = [
  {
    id: 'lang-1',
    name: 'English',
    code: 'en',
    flagEmoji: '🇺🇸',
    description: 'The global language of business and communication',
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 'lang-2',
    name: '日本語',
    code: 'ja',
    flagEmoji: '🇯🇵',
    description: 'Discover the beauty of Japanese culture and language',
    color: 'from-red-400 to-red-600',
  },
  {
    id: 'lang-3',
    name: '한국어',
    code: 'ko',
    flagEmoji: '🇰🇷',
    description: 'Learn the language of K-pop and Korean drama',
    color: 'from-green-400 to-green-600',
  },
  {
    id: 'lang-4',
    name: 'Español',
    code: 'es',
    flagEmoji: '🇪🇸',
    description: 'Speak the language of over 500 million people worldwide',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 'lang-5',
    name: 'Français',
    code: 'fr',
    flagEmoji: '🇫🇷',
    description: 'The language of love, art, and cuisine',
    color: 'from-blue-300 to-red-500',
  },
  {
    id: 'lang-6',
    name: 'Deutsch',
    code: 'de',
    flagEmoji: '🇩🇪',
    description: 'Learn the language of philosophy and engineering',
    color: 'from-gray-600 to-yellow-500',
  },
];

export const courses: Course[] = [
  {
    id: 'course-1',
    languageId: 'lang-1',
    title: 'English for Beginners',
    description: 'Start your English journey with basic vocabulary and grammar',
    level: 'beginner',
    lessonsCount: 24,
    duration: 12,
    imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400',
  },
  {
    id: 'course-2',
    languageId: 'lang-1',
    title: 'Business English',
    description: 'Master professional communication in English',
    level: 'intermediate',
    lessonsCount: 32,
    duration: 16,
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
  },
  {
    id: 'course-3',
    languageId: 'lang-2',
    title: 'Japanese Hiragana & Katakana',
    description: 'Learn the Japanese writing systems from scratch',
    level: 'beginner',
    lessonsCount: 20,
    duration: 10,
    imageUrl: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400',
  },
  {
    id: 'course-4',
    languageId: 'lang-2',
    title: 'Japanese Conversation',
    description: 'Speak Japanese confidently in daily situations',
    level: 'intermediate',
    lessonsCount: 28,
    duration: 14,
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400',
  },
  {
    id: 'course-5',
    languageId: 'lang-3',
    title: 'Korean Hangul Master',
    description: 'Learn the Korean alphabet in just a few hours',
    level: 'beginner',
    lessonsCount: 16,
    duration: 8,
    imageUrl: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=400',
  },
  {
    id: 'course-6',
    languageId: 'lang-3',
    title: 'K-Drama Korean',
    description: 'Learn Korean through popular dramas and K-pop',
    level: 'beginner',
    lessonsCount: 24,
    duration: 12,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400',
  },
];

export const englishWords: Word[] = [
  { id: 'word-1', term: 'Hello', translation: '你好', pronunciation: '/həˈloʊ/', example: 'Hello, how are you?' },
  { id: 'word-2', term: 'Thank you', translation: '谢谢', pronunciation: '/θæŋk juː/', example: 'Thank you very much!' },
  { id: 'word-3', term: 'Goodbye', translation: '再见', pronunciation: '/ˌɡʊdˈbaɪ/', example: 'Goodbye, see you tomorrow!' },
  { id: 'word-4', term: 'Please', translation: '请', pronunciation: '/pliːz/', example: 'Could you help me, please?' },
  { id: 'word-5', term: 'Sorry', translation: '对不起', pronunciation: '/ˈsɔːri/', example: 'I\'m sorry for being late.' },
  { id: 'word-6', term: 'Yes', translation: '是', pronunciation: '/jes/', example: 'Yes, I understand.' },
  { id: 'word-7', term: 'No', translation: '不', pronunciation: '/noʊ/', example: 'No, thank you.' },
  { id: 'word-8', term: 'Love', translation: '爱', pronunciation: '/lʌv/', example: 'I love learning languages.' },
];

export const japaneseWords: Word[] = [
  { id: 'jword-1', term: 'こんにちは', translation: '你好', pronunciation: 'Konnichiwa', example: 'こんにちは、元気ですか？' },
  { id: 'jword-2', term: 'ありがとう', translation: '谢谢', pronunciation: 'Arigatou', example: 'ありがとうございます！' },
  { id: 'jword-3', term: 'さようなら', translation: '再见', pronunciation: 'Sayounara', example: 'さようなら、また明日！' },
  { id: 'jword-4', term: 'お願いします', translation: '请', pronunciation: 'Onegaishimasu', example: 'お願いします、手伝ってください。' },
];

export const koreanWords: Word[] = [
  { id: 'kword-1', term: '안녕하세요', translation: '你好', pronunciation: 'Annyeonghaseyo', example: '안녕하세요, 잘 지내세요?' },
  { id: 'kword-2', term: '감사합니다', translation: '谢谢', pronunciation: 'Gamsahamnida', example: '정말 감사합니다!' },
  { id: 'kword-3', term: '안녕히 가세요', translation: '再见', pronunciation: 'Annyeonghi gaseyo', example: '안녕히 가세요, 내일 뵙겠습니다!' },
];

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    userId: 'user-1',
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: '🎯',
    unlockedAt: new Date(Date.now() - 86400000 * 7),
  },
  {
    id: 'ach-2',
    userId: 'user-1',
    name: 'Word Master',
    description: 'Learn 50 new words',
    icon: '📚',
    unlockedAt: new Date(Date.now() - 86400000 * 5),
  },
  {
    id: 'ach-3',
    userId: 'user-1',
    name: '7-Day Streak',
    description: 'Study for 7 days in a row',
    icon: '🔥',
    unlockedAt: new Date(Date.now() - 86400000 * 3),
  },
  {
    id: 'ach-4',
    userId: 'user-1',
    name: 'Night Owl',
    description: 'Study after 10 PM',
    icon: '🦉',
    unlockedAt: new Date(Date.now() - 86400000 * 2),
  },
];

export const communityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    userId: 'user-2',
    username: 'Sarah Chen',
    avatarUrl: 'https://i.pravatar.cc/150?img=1',
    content: 'Just finished my first Japanese lesson! The hiragana characters are so beautiful 😊 がんばります!',
    likes: 42,
    createdAt: new Date(Date.now() - 3600000 * 2),
  },
  {
    id: 'post-2',
    userId: 'user-3',
    username: 'Marco Rodriguez',
    avatarUrl: 'https://i.pravatar.cc/150?img=2',
    content: '30-day streak achieved! 🎉 Learning English has been an amazing journey. Consistency really is key!',
    likes: 128,
    createdAt: new Date(Date.now() - 3600000 * 5),
  },
  {
    id: 'post-3',
    userId: 'user-4',
    username: 'Ji-min Park',
    avatarUrl: 'https://i.pravatar.cc/150?img=3',
    content: '한국어를 배우는 게 이렇게 재미있을 줄 몰랐어요! The K-drama lessons are so much fun 🥰',
    likes: 67,
    createdAt: new Date(Date.now() - 3600000 * 8),
  },
  {
    id: 'post-4',
    userId: 'user-5',
    username: 'Emma Wilson',
    avatarUrl: 'https://i.pravatar.cc/150?img=4',
    content: 'Just passed my intermediate English exam! Thank you to everyone in this community for the support 💪',
    likes: 89,
    createdAt: new Date(Date.now() - 3600000 * 24),
  },
];

export const grammarQuestions = [
  {
    id: 'q1',
    question: 'Choose the correct form: She ___ to school every day.',
    options: ['go', 'goes', 'going', 'gone'],
    correct: 1,
  },
  {
    id: 'q2',
    question: 'Which sentence is correct?',
    options: [
      'I am liking chocolate',
      'I likes chocolate',
      'I like chocolate',
      'I liking chocolate',
    ],
    correct: 2,
  },
  {
    id: 'q3',
    question: 'Complete: ___ you seen this movie before?',
    options: ['Did', 'Have', 'Has', 'Do'],
    correct: 1,
  },
];

export const listeningAudios = [
  {
    id: 'audio1',
    title: 'Greetings',
    transcript: 'Hello! Nice to meet you. My name is John.',
    question: 'What is the speaker\'s name?',
    options: ['Mike', 'John', 'Tom', 'David'],
    correct: 1,
  },
  {
    id: 'audio2',
    title: 'Weather',
    transcript: 'The weather today is sunny and warm.',
    question: 'How is the weather today?',
    options: ['Rainy', 'Cloudy', 'Sunny', 'Snowy'],
    correct: 2,
  },
];
