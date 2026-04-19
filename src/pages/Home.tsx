import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  Zap, 
  Trophy, 
  Users, 
  ChevronRight,
  BookOpen,
  MessageSquare,
  Headphones,
  GraduationCap
} from 'lucide-react';
import { LanguageCard } from '../components/LanguageCard';
import { CourseCard } from '../components/CourseCard';
import { useLearningStore } from '../stores/useLearningStore';

export const Home: React.FC = () => {
  const { getLanguages, getCourses, selectedLanguage, setSelectedLanguage } = useLearningStore();
  const languages = getLanguages();
  const courses = selectedLanguage ? getCourses(selectedLanguage.id) : [];

  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Learning',
      description: 'Engage with dynamic lessons designed for maximum retention and fun',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: MessageSquare,
      title: 'Speaking Practice',
      description: 'Improve your pronunciation with real-time feedback and guidance',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: Headphones,
      title: 'Listening Skills',
      description: 'Train your ear with authentic conversations and varied accents',
      color: 'from-purple-400 to-purple-600',
    },
    {
      icon: Trophy,
      title: 'Achievements',
      description: 'Earn badges and celebrate milestones on your learning journey',
      color: 'from-yellow-400 to-orange-500',
    },
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cream-200 via-cream-100 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl animate-bounce-subtle" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-3xl animate-bounce-subtle" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-6">
                <Globe size={18} />
                <span className="text-sm font-medium">50+ Languages Available</span>
              </div>
              <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-accent-500 mb-6 leading-tight">
                Learn a New Language,
                <span className="text-primary-600"> Open New Worlds</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg">
                Experience immersive, interactive language learning that adapts to your style and pace. Start your journey today!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/courses"
                  className="px-8 py-4 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  <span>Start Learning</span>
                  <ChevronRight size={20} />
                </Link>
                <Link
                  to="/learn"
                  className="px-8 py-4 bg-white text-accent-500 rounded-xl font-semibold hover:bg-cream-100 transition-all duration-200 shadow-md hover:shadow-lg border border-gray-200"
                >
                  Try a Free Lesson
                </Link>
              </div>
            </div>

            <div className="relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600"
                  alt="Language Learning"
                  className="rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                      <Zap className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-accent-500">15M+</p>
                      <p className="text-gray-600 text-sm">Active Learners</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <Trophy className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-accent-500">4.9</p>
                      <p className="text-gray-600 text-sm">App Rating</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Language Selection */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-accent-500 mb-4">
              Choose Your Language
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Start your journey with our most popular languages, or explore our full catalog
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {languages.map((language) => (
              <LanguageCard
                key={language.id}
                language={language}
                isSelected={selectedLanguage?.id === language.id}
                onClick={() => setSelectedLanguage(language)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      {selectedLanguage && courses.length > 0 && (
        <section className="py-20 bg-cream-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="font-playfair text-4xl font-bold text-accent-500 mb-2">
                  {selectedLanguage.name} Courses
                </h2>
                <p className="text-gray-600 text-lg">
                  Start with our most popular courses for {selectedLanguage.name}
                </p>
              </div>
              <Link
                to="/courses"
                className="hidden md:flex items-center space-x-2 text-primary-600 font-medium hover:text-primary-700"
              >
                <span>View All Courses</span>
                <ChevronRight size={20} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.slice(0, 3).map((course) => (
                <CourseCard key={course.id} course={course} progress={Math.floor(Math.random() * 50)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-accent-500 mb-4">
              Why Choose Lingua?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our platform is designed with the learner in mind, combining proven methods with cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center p-8 rounded-2xl bg-cream-50 hover:bg-cream-100 transition-all duration-300 hover:shadow-lg">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-accent-500 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-accent-500 to-accent-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <GraduationCap className="text-white/80 mx-auto mb-6" size={64} />
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join millions of learners and discover the joy of mastering a new language today
          </p>
          <Link
            to="/register"
            className="inline-flex items-center space-x-2 px-10 py-4 bg-white text-accent-600 rounded-xl font-bold hover:bg-cream-100 transition-all duration-200 shadow-xl hover:shadow-2xl"
          >
            <span>Get Started Free</span>
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};
