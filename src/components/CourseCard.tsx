import React from 'react';
import { Clock, BookOpen, ChevronRight } from 'lucide-react';
import { Course } from '../types';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
  progress?: number;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, progress = 0 }) => {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getLevelLabel = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'Beginner';
      case 'intermediate':
        return 'Intermediate';
      case 'advanced':
        return 'Advanced';
      default:
        return 'All Levels';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.imageUrl || 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400'}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(course.level)}`}>
            {getLevelLabel(course.level)}
          </span>
        </div>
        {progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-3">
            <div className="flex items-center justify-between text-white text-sm mb-1">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-white/30 rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-accent-500 mb-2 group-hover:text-primary-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <BookOpen size={16} />
              <span>{course.lessonsCount} Lessons</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>{course.duration} hours</span>
            </div>
          </div>
        </div>

        <Link
          to="/learn"
          className="flex items-center justify-center space-x-2 w-full py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors duration-200 font-medium"
        >
          <span>Start Learning</span>
          <ChevronRight size={18} />
        </Link>
      </div>
    </div>
  );
};
