import React, { useState } from 'react';
import { Search, Filter, BookOpen, Clock, Star, ChevronRight } from 'lucide-react';
import { CourseCard } from '../components/CourseCard';
import { LanguageCard } from '../components/LanguageCard';
import { useLearningStore } from '../stores/useLearningStore';

export const Courses: React.FC = () => {
  const { getLanguages, getCourses, selectedLanguage, setSelectedLanguage } = useLearningStore();
  const languages = getLanguages();
  const allCourses = selectedLanguage ? getCourses(selectedLanguage.id) : [];
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = levelFilter === 'all' || course.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-cream-50 pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-gradient-to-br from-accent-500 to-accent-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4 animate-slide-up">
              Explore Courses
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Discover the perfect course to start or advance your language learning journey
            </p>
          </div>
        </div>
      </div>

      {/* Language Selection */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-2xl font-bold text-accent-500 mb-8 text-center">
            Choose a Language
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {languages.map((language) => (
              <div key={language.id} className="cursor-pointer">
                <LanguageCard
                  language={language}
                  isSelected={selectedLanguage?.id === language.id}
                  onClick={() => setSelectedLanguage(language)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedLanguage && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-10">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder={`Search ${selectedLanguage.name} courses...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value as any)}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                >
                  <option value="all">All Levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
                <button className="px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 bg-white flex items-center space-x-2">
                  <Filter size={20} />
                  <span className="hidden sm:inline">More Filters</span>
                </button>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-playfair text-2xl font-bold text-accent-500">
                {selectedLanguage.name} Courses
                <span className="text-gray-500 font-normal text-lg ml-2">
                  ({filteredCourses.length} results)
                </span>
              </h2>
            </div>

            {/* Course Grid */}
            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    progress={Math.floor(Math.random() * 80)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="text-gray-400" size={48} />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses found</h3>
                <p className="text-gray-500">Try adjusting your search or filters</p>
              </div>
            )}

            {/* Popular Courses Section */}
            {filteredCourses.length > 0 && (
              <div className="mt-16">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-playfair text-2xl font-bold text-accent-500">
                    Most Popular
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {allCourses.slice(0, 3).map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      progress={Math.floor(Math.random() * 60)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {!selectedLanguage && (
        <section className="py-20">
          <div className="max-w-2xl mx-auto text-center px-4">
            <div className="w-32 h-32 bg-cream-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <BookOpen className="text-primary-400" size={64} />
            </div>
            <h2 className="font-playfair text-3xl font-bold text-accent-500 mb-4">
              Select a Language to Begin
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Choose a language from the options above to browse available courses and start learning
            </p>
          </div>
        </section>
      )}
    </div>
  );
};
