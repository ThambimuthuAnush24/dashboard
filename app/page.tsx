'use client';

import { useApp } from '@/context/AppContext';
import { RoleSelector } from '@/components/RoleSelector';
import { UserDashboard } from '@/components/dashboards/UserDashboard';
import { EmployeeDashboard } from '@/components/dashboards/EmployeeDashboard';
import { ManagerDashboard } from '@/components/dashboards/ManagerDashboard';

export default function Home() {
  const { currentRole, setCurrentRole } = useApp();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🚗</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AutoMobile Service System</h1>
                <p className="text-sm text-gray-600">Enterprise Service Management Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Current Role</p>
                <p className="text-lg font-semibold text-gray-900 capitalize">{currentRole}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <RoleSelector currentRole={currentRole} onRoleChange={setCurrentRole} />
        </div>

        {/* Role-based Dashboard */}
        <div className="mt-8">
          {currentRole === 'user' && <UserDashboard />}
          {currentRole === 'employee' && <EmployeeDashboard />}
          {currentRole === 'manager' && <ManagerDashboard />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            © 2025 AutoMobile Service System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

