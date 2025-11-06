import React from 'react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onViewDetails?: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ 
  project, 
  onViewDetails 
}) => {
  const statusColors = {
    requested: 'bg-gray-100 text-gray-800',
    approved: 'bg-blue-100 text-blue-800',
    'in-progress': 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-gray-800 mb-1">{project.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
        </div>
        <div className="flex flex-col gap-1 ml-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[project.status]}`}>
            {project.status}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${priorityColors[project.priority]}`}>
            {project.priority}
          </span>
        </div>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-2">
          <span>👤</span>
          <span>{project.customerName}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>🚗</span>
          <span>{project.vehicleInfo.year} {project.vehicleInfo.make} {project.vehicleInfo.model}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>💰</span>
            <span className="font-semibold text-green-600">${project.estimatedCost.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>⏱️</span>
            <span>{project.estimatedTime}h</span>
          </div>
        </div>
        {project.assignedEmployeeName && (
          <div className="flex items-center gap-2">
            <span>🔧</span>
            <span>{project.assignedEmployeeName}</span>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
          <span>Progress</span>
          <span>{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-purple-600 h-2 rounded-full transition-all"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {onViewDetails && (
        <button 
          onClick={() => onViewDetails(project.id)}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-md text-sm font-medium transition-colors"
        >
          View Details
        </button>
      )}
    </div>
  );
};
