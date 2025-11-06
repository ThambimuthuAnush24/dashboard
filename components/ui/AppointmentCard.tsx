import React from 'react';
import { Appointment } from '@/types';

interface AppointmentCardProps {
  appointment: Appointment;
  onViewDetails?: (id: string) => void;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({ 
  appointment, 
  onViewDetails 
}) => {
  const statusColors = {
    scheduled: 'bg-blue-100 text-blue-800',
    'in-progress': 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-gray-800">{appointment.serviceName}</h3>
          <p className="text-sm text-gray-600">{appointment.customerName}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[appointment.status]}`}>
          {appointment.status}
        </span>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-2">
          <span>🚗</span>
          <span>{appointment.vehicleInfo.year} {appointment.vehicleInfo.make} {appointment.vehicleInfo.model}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>📅</span>
          <span>{new Date(appointment.appointmentDate).toLocaleString()}</span>
        </div>
        {appointment.assignedEmployeeName && (
          <div className="flex items-center gap-2">
            <span>👤</span>
            <span>{appointment.assignedEmployeeName}</span>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
          <span>Progress</span>
          <span>{appointment.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${appointment.progress}%` }}
          />
        </div>
      </div>

      {onViewDetails && (
        <button 
          onClick={() => onViewDetails(appointment.id)}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-md text-sm font-medium transition-colors"
        >
          View Details
        </button>
      )}
    </div>
  );
};
