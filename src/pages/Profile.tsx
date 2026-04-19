import React from 'react';
import { User, Settings, LogOut, BookOpen, Trophy, Calendar, Edit } from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';
import { useLearningStore } from '../stores/useLearningStore';

export const Profile: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuthStore();
  const { progress } = useLearningStore();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <User size={48} className="text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-accent-500 mb-4">Please sign in</h2>
          <p className="text-gray-600 mb-8">You need to be logged in to view your profile</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white/30">
              <span className="text-5xl font-bold">{user?.username?.charAt(0) || 'U'}</span>
            </div>
            <h1 className="font-playfair text-4xl font-bold mb-2">{user?.username || 'User'}</h1>
            <p className="text-white/90">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <section className="py-8 -mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <BookOpen className="text-blue-600" size={24} />
              </div>
              <p className="text-2xl font-bold text-accent-500">{progress?.totalWords || 0}</p>
              <p className="text-gray-600 text-sm">Words</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Trophy className="text-green-600" size={24} />
              </div>
              <p className="text-2xl font-bold text-accent-500">4</p>
              <p className="text-gray-600 text-sm">Achievements</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Calendar className="text-orange-600" size={24} />
              </div>
              <p className="text-2xl font-bold text-accent-500">{progress?.streak || 0}</p>
              <p className="text-gray-600 text-sm">Day Streak</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <BookOpen className="text-purple-600" size={24} />
              </div>
              <p className="text-2xl font-bold text-accent-500">{progress?.completedLessons || 0}</p>
              <p className="text-gray-600 text-sm">Lessons</p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Settings */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Account Settings */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="font-playfair text-xl font-bold text-accent-500 mb-6 flex items-center gap-2">
              <Settings size={24} />
              Account Settings
            </h2>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-cream-50 transition-colors duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <User size={20} className="text-primary-600" />
                  </div>
                  <span className="font-medium text-accent-500">Edit Profile</span>
                </div>
                <Edit size={20} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-cream-50 transition-colors duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Settings size={20} className="text-blue-600" />
                  </div>
                  <span className="font-medium text-accent-500">Preferences</span>
                </div>
                <Edit size={20} className="text-gray-400" />
              </button>
            </div>
          </div>

          {/* Learning Settings */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="font-playfair text-xl font-bold text-accent-500 mb-6 flex items-center gap-2">
              <BookOpen size={24} />
              Learning Settings
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-cream-50">
                <p className="text-sm text-gray-600 mb-2">Current Language</p>
                <p className="font-semibold text-accent-500">English</p>
              </div>
              <div className="p-4 rounded-xl bg-cream-50">
                <p className="text-sm text-gray-600 mb-2">Daily Goal</p>
                <p className="font-semibold text-accent-500">30 minutes</p>
              </div>
              <div className="p-4 rounded-xl bg-cream-50">
                <p className="text-sm text-gray-600 mb-2">Notifications</p>
                <p className="font-semibold text-accent-500">Enabled</p>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 p-4 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors duration-200 font-medium"
          >
            <LogOut size={20} />
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};
