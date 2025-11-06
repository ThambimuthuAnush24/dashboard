'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { StatCard } from '@/components/ui/StatCard';
import { AppointmentCard } from '@/components/ui/AppointmentCard';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { BarChart } from '@/components/charts/BarChart';
import { LineChart } from '@/components/charts/LineChart';
import { PieChart } from '@/components/charts/PieChart';

export const ManagerDashboard: React.FC = () => {
  const { 
    appointments, 
    projects, 
    timeLogs,
    dashboardStats,
    serviceAnalytics,
    employeeWorkload,
    updateProject
  } = useApp();
  
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'employees' | 'projects' | 'requests'>('overview');

  // Pending project requests
  const pendingProjects = projects.filter(p => p.status === 'requested');
  
  // Service performance data
  const servicePerformanceData = serviceAnalytics.map(sa => ({
    label: sa.serviceName.split(' ')[0], // Shorten labels
    value: sa.completedBookings,
    color: '#3b82f6'
  }));

  // Revenue by service
  const revenueData = serviceAnalytics.map(sa => ({
    label: sa.serviceName.split(' ')[0],
    value: Math.round(sa.revenue / 1000), // In thousands
  }));

  // Employee workload comparison
  const employeeWorkloadData = employeeWorkload.map(ew => ({
    label: ew.employeeName.split(' ')[0],
    value: ew.totalHoursLogged,
    color: '#8b5cf6'
  }));

  // Appointment status distribution
  const appointmentStatusData = [
    { 
      label: 'Scheduled', 
      value: appointments.filter(a => a.status === 'scheduled').length,
      color: '#3b82f6'
    },
    { 
      label: 'In Progress', 
      value: appointments.filter(a => a.status === 'in-progress').length,
      color: '#f59e0b'
    },
    { 
      label: 'Completed', 
      value: appointments.filter(a => a.status === 'completed').length,
      color: '#10b981'
    }
  ];

  // Project status distribution
  const projectStatusData = [
    { 
      label: 'Requested', 
      value: projects.filter(p => p.status === 'requested').length,
      color: '#6b7280'
    },
    { 
      label: 'Approved', 
      value: projects.filter(p => p.status === 'approved').length,
      color: '#3b82f6'
    },
    { 
      label: 'In Progress', 
      value: projects.filter(p => p.status === 'in-progress').length,
      color: '#f59e0b'
    },
    { 
      label: 'Completed', 
      value: projects.filter(p => p.status === 'completed').length,
      color: '#10b981'
    }
  ];

  // Monthly trends (mock data)
  const monthlyTrends = [
    { label: 'Jan', value: 45 },
    { label: 'Feb', value: 52 },
    { label: 'Mar', value: 48 },
    { label: 'Apr', value: 61 },
    { label: 'May', value: 55 },
    { label: 'Jun', value: 67 }
  ];

  const handleApproveProject = (projectId: string) => {
    updateProject(projectId, { status: 'approved' });
  };

  const handleRejectProject = (projectId: string) => {
    updateProject(projectId, { status: 'rejected' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Manager Dashboard</h1>
          <p className="text-gray-600 mt-1">Monitor operations, analytics, and team performance</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📊 Overview
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'services'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🔧 Services
          </button>
          <button
            onClick={() => setActiveTab('employees')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'employees'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            👥 Employees
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'projects'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            ⚙️ Projects
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-6 py-2 rounded-lg font-medium transition-all relative ${
              activeTab === 'requests'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📋 Requests
            {pendingProjects.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {pendingProjects.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard
              title="Total Appointments"
              value={dashboardStats.totalAppointments}
              icon="📅"
              color="blue"
              trend={{ value: 12, isPositive: true }}
            />
            <StatCard
              title="Active Services"
              value={dashboardStats.inProgressServices}
              icon="⚙️"
              color="orange"
            />
            <StatCard
              title="Total Revenue"
              value={`$${(dashboardStats.totalRevenue / 1000).toFixed(1)}K`}
              icon="💰"
              color="green"
              trend={{ value: 8, isPositive: true }}
            />
            <StatCard
              title="Employee Utilization"
              value={`${dashboardStats.employeeUtilization}%`}
              icon="👥"
              color="purple"
              trend={{ value: 3, isPositive: true }}
            />
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard
              title="Pending Appointments"
              value={dashboardStats.pendingAppointments}
              icon="⏳"
              color="orange"
            />
            <StatCard
              title="Completed Today"
              value={dashboardStats.completedToday}
              icon="✅"
              color="green"
            />
            <StatCard
              title="Active Projects"
              value={dashboardStats.activeProjects}
              icon="🔧"
              color="purple"
            />
            <StatCard
              title="Total Customers"
              value={dashboardStats.totalCustomers}
              icon="👤"
              color="blue"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LineChart
              data={monthlyTrends}
              title="Monthly Service Completions"
              color="#8b5cf6"
            />
            <BarChart
              data={employeeWorkloadData}
              title="Employee Hours (This Week)"
              height={250}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PieChart
              data={appointmentStatusData}
              title="Appointment Status Distribution"
            />
            <PieChart
              data={projectStatusData}
              title="Project Status Distribution"
            />
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Appointments</h2>
              <div className="space-y-4">
                {appointments.slice(0, 3).map(appointment => (
                  <AppointmentCard key={appointment.id} appointment={appointment} />
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Active Projects</h2>
              <div className="space-y-4">
                {projects.filter(p => p.status === 'in-progress').slice(0, 3).map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Services Tab */}
      {activeTab === 'services' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <BarChart
              data={servicePerformanceData}
              title="Service Completions"
              height={300}
            />
            <LineChart
              data={revenueData}
              title="Revenue by Service (in $1000s)"
              color="#10b981"
              height={250}
            />
          </div>

          {/* Service Analytics Table */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Service Performance Details</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Service</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Total Bookings</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Completed</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">In Progress</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Avg Time (h)</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700">Revenue</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Satisfaction</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceAnalytics.map(service => (
                    <tr key={service.serviceId} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-800">{service.serviceName}</td>
                      <td className="py-3 px-4 text-center text-gray-600">{service.totalBookings}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                          {service.completedBookings}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm font-semibold">
                          {service.inProgressBookings}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center text-gray-600">{service.averageCompletionTime.toFixed(1)}</td>
                      <td className="py-3 px-4 text-right font-semibold text-green-600">
                        ${service.revenue.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-yellow-500">{'⭐'.repeat(Math.round(service.customerSatisfaction))}</span>
                        <span className="text-gray-400 ml-1 text-sm">({service.customerSatisfaction})</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Employees Tab */}
      {activeTab === 'employees' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <BarChart
              data={employeeWorkloadData}
              title="Employee Workload (Hours)"
              height={300}
            />
            <BarChart
              data={employeeWorkload.map(ew => ({
                label: ew.employeeName.split(' ')[0],
                value: ew.completedTasks,
                color: '#10b981'
              }))}
              title="Completed Tasks by Employee"
              height={300}
            />
          </div>

          {/* Employee Performance Table */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Employee Performance</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Employee</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Active Services</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Active Projects</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Hours Logged</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Completed</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Efficiency</th>
                  </tr>
                </thead>
                <tbody>
                  {employeeWorkload.map(employee => (
                    <tr key={employee.employeeId} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-800">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                            {employee.employeeName.charAt(0)}
                          </div>
                          {employee.employeeName}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {employee.activeServices}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {employee.activeProjects}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-semibold text-gray-700">
                        {employee.totalHoursLogged}h
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {employee.completedTasks}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-600 h-2 rounded-full"
                              style={{ width: `${employee.efficiency}%` }}
                            />
                          </div>
                          <span className="text-sm font-semibold text-gray-700">{employee.efficiency}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Time Log Approvals */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Pending Time Log Approvals</h2>
            <div className="space-y-3">
              {timeLogs.filter(log => log.status === 'logged').map(log => (
                <div key={log.id} className="border border-gray-200 rounded-lg p-4 flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-800">{log.employeeName}</h3>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-600">{log.taskName}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{log.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>📅 {new Date(log.date).toLocaleDateString()}</span>
                      <span>⏱️ {log.hours} hours</span>
                      <span className="capitalize">{log.taskType}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button className="bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:bg-green-700">
                      Approve
                    </button>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700">
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <>
          <div className="mb-6">
            <PieChart
              data={projectStatusData}
              title="Project Status Overview"
              size={250}
            />
          </div>

          <div className="space-y-6">
            {/* In Progress Projects */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">🔨 In Progress Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.filter(p => p.status === 'in-progress').map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>

            {/* Approved Projects */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">✅ Approved Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.filter(p => p.status === 'approved').map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>

            {/* Completed Projects */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">🎉 Completed Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.filter(p => p.status === 'completed').map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Requests Tab */}
      {activeTab === 'requests' && (
        <>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Pending Project Requests ({pendingProjects.length})
            </h2>
            
            {pendingProjects.length > 0 ? (
              <div className="space-y-6">
                {pendingProjects.map(project => (
                  <div key={project.id} className="border-2 border-gray-200 rounded-lg p-6 hover:border-purple-300 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            project.priority === 'high' 
                              ? 'bg-red-100 text-red-800'
                              : project.priority === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {project.priority} priority
                          </span>
                        </div>
                        <p className="text-gray-600 mb-4">{project.description}</p>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Customer:</span>
                            <span className="ml-2 font-semibold text-gray-800">{project.customerName}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Vehicle:</span>
                            <span className="ml-2 font-semibold text-gray-800">
                              {project.vehicleInfo.year} {project.vehicleInfo.make} {project.vehicleInfo.model}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">License Plate:</span>
                            <span className="ml-2 font-semibold text-gray-800">{project.vehicleInfo.licensePlate}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Submitted:</span>
                            <span className="ml-2 font-semibold text-gray-800">
                              {new Date(project.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                      <button 
                        onClick={() => handleApproveProject(project.id)}
                        className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                      >
                        ✓ Approve Project
                      </button>
                      <button 
                        onClick={() => handleRejectProject(project.id)}
                        className="flex-1 bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
                      >
                        ✗ Reject Project
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <p className="text-xl text-gray-600">No pending requests</p>
                <p className="text-gray-500 mt-2">All project requests have been reviewed</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
