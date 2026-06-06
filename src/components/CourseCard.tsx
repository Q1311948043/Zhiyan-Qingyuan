import React from 'react';
import { BookOpen, Award, ArrowRight } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onSelect: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelect }) => {
  return (
    <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-4 shadow-sm hover:border-[#B32323] transition-all duration-300 relative overflow-hidden group">
      {/* Decorative vertical line indicating active study state */}
      <div 
        className={`absolute left-0 top-0 bottom-0 w-1 ${
          course.progress > 0 ? 'bg-[#B32323]' : 'bg-[#A48763]/30'
        }`}
      />

      <div className="flex justify-between items-start mb-2 pl-1">
        <div>
          <span className="text-[10px] text-[#A48763] font-semibold bg-[#A48763]/10 px-1.5 py-0.5 rounded mr-1.5 uppercase tracking-wide">
            {course.progress > 0 ? '在学' : '未开始'}
          </span>
          <span className="text-[11px] text-[#777] font-medium">{course.tag}</span>
          <h3 className="text-[14px] font-bold text-[#222] mt-1 group-hover:text-[#B32323] transition-colors">
            {course.title}
          </h3>
        </div>
        
        {course.progress >= 100 ? (
          <div className="text-emerald-600 bg-emerald-50 p-1 rounded-full">
            <Award className="w-4 h-4" />
          </div>
        ) : (
          <div className="text-[#A48763] p-1">
            <BookOpen className="w-4 h-4" />
          </div>
        )}
      </div>

      <p className="text-[12px] text-[#666] leading-relaxed mb-4 pl-1">
        {course.desc}
      </p>

      {/* Progress tracking indicator */}
      <div className="space-y-1.5 mb-3 pl-1">
        <div className="flex justify-between text-[11px] text-[#555]">
          <span>学习进度</span>
          <span className="font-bold">{course.progress}%</span>
        </div>
        <div className="w-full bg-[#E8DDD0] h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-[#B32323] h-full transition-all duration-500 ease-out" 
            style={{ width: `${course.progress}%` }}
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-end pt-1">
        <button
          onClick={() => onSelect(course)}
          id={`btn-course-action-${course.id}`}
          className={`flex items-center space-x-1.5 text-[11px] font-bold px-3 py-1.5 rounded-lg border transition-all ${
            course.progress > 0
              ? 'bg-[#B32323] text-white border-[#B32323] hover:bg-[#971E1E]'
              : 'bg-transparent text-[#222] border-[#E8DDD0] hover:bg-[#F3EFE6]'
          }`}
        >
          <span>{course.progress > 0 ? '继续学习' : '开始学习'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
