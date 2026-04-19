import React from 'react';
import { TrendingUp, Trophy, Calendar, BookOpen, Clock, Star, CheckCircle2 as LucideCheckCircle2 } from 'lucide-react';
import { useLearningStore } from '../stores/useLearningStore';
import { achievements } from '../data/mockData';

export const Progress: React.FC = () => {
  const { progress } = useLearningStore();

  const weeklyData = [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 60 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 90 },
    { day: 'Fri', minutes: 45 },
    { day: 'Sat', minutes: 120 },
    { day: 'Sun', minutes: 60 },
  ];

  const maxMinutes = Math.max(...weeklyData.map(d => d.minutes));

  return (
    <div className="min-h-screen bg-cream-50 pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4 animate-slide-up">
              Your Progress
            </h1>
            <p className="text-xl text-white/90 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Keep up the great work!
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <section className="py-12 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Words */}
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
                  <BookOpen className="text-white" size={28} />
                </div>
              </div>
              <p className="text-4xl font-bold text-accent-500 mb-1">
                {progress?.totalWords || 0}
              </p>
              <p className="text-gray-600">Words Learned</p>
            </div>

            {/* Study Time */}
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                  <Clock className="text-white" size={28} />
                </div>
              </div>
              <p className="text-4xl font-bold text-accent-500 mb-1">
                {Math.floor((progress?.studyMinutes || 0) / 60)}h
              </p>
              <p className="text-gray-600">Study Time</p>
            </div>

            {/* Streak */}
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center">
                  <Calendar className="text-white" size={28} />
                </div>
              </div>
              <p className="text-4xl font-bold text-accent-500 mb-1">
                {progress?.streak || 0}
              </p>
              <p className="text-gray-600">Day Streak 🔥</p>
            </div>

            {/* Lessons Completed */}
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-white" size={28} />
                </div>
              </div>
              <p className="text-4xl font-bold text-accent-500 mb-1">
                {progress?.completedLessons || 0}
              </p>
              <p className="text-gray-600">Lessons Done</p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Activity */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-2xl font-bold text-accent-500 mb-8">
            Weekly Activity
          </h2>
          <div className="bg-cream-50 rounded-2xl p-8">
            <div className="flex items-end justify-between h-64 gap-4">
              {weeklyData.map((item, index) => (
                <div key={item.day} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gray-200 rounded-t-lg relative" style={{ height: `${(item.minutes / maxMinutes) * 200}px` }}>
                    <div
                      className="absolute bottom-0 w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg transition-all duration-500"
                      style={{ height: '100%' }}
                    />
                  </div>
                  <span className="mt-4 text-sm font-medium text-gray-600">{item.day}</span>
                  <span className="text-xs text-gray-500">{item.minutes}m</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-playfair text-2xl font-bold text-accent-500">
              Achievements
            </h2>
            <span className="text-gray-600">{achievements.length} Unlocked</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.id}
                className="bg-white rounded-2xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-5xl">{achievement.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-accent-500 mb-2">
                    {achievement.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {achievement.description}
                  </p>
                  <div className="flex items-center justify-center text-xs text-gray-500">
                    <Calendar size={14} className="mr-1" />
                    {new Date(achievement.unlockedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-2xl font-bold text-accent-500 mb-8 text-center">
            Your Learning Path
          </h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500" />
            {[
              { title: 'Basic Greetings', completed: true, date: '2 days ago' },
              { title: 'Numbers & Counting', completed: true, date: '1 day ago' },
              { title: 'Everyday Phrases', completed: false, current: true },
              { title: 'Basic Grammar', completed: false },
              { title: 'Conversation Practice', completed: false },
            ].map((item, index) => (
              <div key={index} className="flex items-start mb-8 last:mb-0">
                <div className="relative mr-6">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center z-10 ${
                    item.completed
                      ? 'bg-gradient-to-br from-green-400 to-green-600'
                      : item.current
                      ? 'bg-gradient-to-br from-primary-400 to-primary-600 ring-4 ring-primary-100'
                      : 'bg-gray-200'
                  }`}>
                    {item.completed ? (
                      <LucideCheckCircle2 className="text-white" size={32} />
                    ) : (
                      <span className="text-white font-bold text-xl">{index + 1}</span>
                    )}
                  </div>
                </div>
                <div className="flex-1 bg-cream-50 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`font-semibold text-lg ${
                      item.current ? 'text-primary-600' : item.completed ? 'text-accent-500' : 'text-gray-500'
                    }`}>
                      {item.title}
                    </h3>
                    {item.current && (
                      <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-xs font-medium">
                        Current
                      </span>
                    )}
                  </div>
                  {item.date && (
                    <p className="text-sm text-gray-500">{item.date}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
