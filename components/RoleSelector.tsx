'use client';

import React from 'react';
import { UserRole } from '@/types';

interface RoleSelectorProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({ currentRole, onRoleChange }) => {
  const roles: { value: UserRole; label: string; icon: string; description: string }[] = [
    {
      value: 'user',
      label: 'Customer',
      icon: '👤',
      description: 'Book services and track progress'
    },
    {
      value: 'employee',
      label: 'Employee',
      icon: '🔧',
      description: 'Manage tasks and log time'
    },
    {
      value: 'manager',
      label: 'Manager',
      icon: '👔',
      description: 'Monitor operations and analytics'
    }
  ];

  const currentRoleData = roles.find(r => r.value === currentRole);

  return (
    <div className="bg-white border-2 border-gray-200 rounded-xl shadow-md p-6">
      <label htmlFor="role-select" className="block text-lg font-semibold text-gray-800 mb-3">
        Select Your Role
      </label>
      
      <select
        id="role-select"
        value={currentRole}
        onChange={(e) => onRoleChange(e.target.value as UserRole)}
        className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white cursor-pointer transition-all hover:border-gray-400"
      >
        {roles.map(role => (
          <option key={role.value} value={role.value}>
            {role.icon} {role.label} - {role.description}
          </option>
        ))}
      </select>

      {currentRoleData && (
        <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{currentRoleData.icon}</span>
            <div>
              <h3 className="font-bold text-gray-800 text-lg">{currentRoleData.label} Dashboard</h3>
              <p className="text-sm text-gray-600">{currentRoleData.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
