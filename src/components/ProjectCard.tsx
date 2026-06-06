import React from 'react';
import { Calendar, MapPin, User, Users } from 'lucide-react';
import { ResearchProject } from '../types';

interface ProjectCardProps {
  project: ResearchProject;
  onSelect: (project: ResearchProject) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-4 shadow-sm hover:border-[#B32323] transition-all duration-300 relative group overflow-hidden">
      {/* Decorative Ribbon for Primary Featured Camps */}
      {project.tags.includes('精选') && (
        <div className="absolute top-0 right-0 bg-[#B32323] text-white text-[9px] font-bold px-2 py-0.5 rounded-bl">
          精选
        </div>
      )}

      {/* Tags Row */}
      <div className="flex flex-wrap gap-1.5 mb-2.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[9px] bg-[#A48763]/10 text-[#A48763] font-semibold px-1.5 py-0.5 rounded border border-[#E8DDD0]/50"
          >
            {tag}
          </span>
        ))}
      </div>

      <h3 className="text-[15px] font-bold text-[#222] mb-1.5 group-hover:text-[#B32323] transition-colors">
        {project.title}
      </h3>

      <p className="text-[12px] text-[#666] leading-relaxed mb-4">
        {project.desc}
      </p>

      {/* Spec details lines */}
      <div className="space-y-2 mb-4 border-t border-[#E8DDD0]/50 pt-3 text-[11px] text-[#555]">
        <div className="flex items-center space-x-2">
          <Calendar className="w-3.5 h-3.5 text-[#A48763]" />
          <span>时间：{project.time}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <MapPin className="w-3.5 h-3.5 text-[#A48763]" />
          <span>地点：{project.location}</span>
        </div>

        <div className="flex items-center space-x-2">
          <User className="w-3.5 h-3.5 text-[#A48763]" />
          <span>导师：{project.mentor}</span>
        </div>

        <div className="flex items-center justify-between text-[10px] text-[#888] pt-1">
          <div className="flex items-center space-x-1">
            <Users className="w-3.5 h-3.5" />
            <span>剩余名额：</span>
            <span className="text-[#B32323] font-bold">
              {project.slotsLeft}/{project.slotsTotal}
            </span>
          </div>
          <span>行前导学已配齐</span>
        </div>
      </div>

      {/* Pricing & Call-to-action */}
      <div className="flex justify-between items-center bg-[#FDFBF7] border border-[#FAF0E1] -mx-4 -mb-4 p-3 rounded-b-xl">
        <div>
          <span className="text-[10px] text-[#777] block">研学费用</span>
          <span className="text-base font-bold text-[#B32323]">
            ￥{project.price} <span className="text-[11px] font-normal text-[#666]">/人</span>
          </span>
        </div>

        <button
          onClick={() => onSelect(project)}
          id={`btn-proj-signup-${project.id}`}
          className="bg-[#B32323] hover:bg-[#971E1E] text-white text-[11px] font-bold px-4 py-2 rounded-lg transition-transform transform active:scale-95 shadow-sm"
        >
          立即报名
        </button>
      </div>
    </div>
  );
};
