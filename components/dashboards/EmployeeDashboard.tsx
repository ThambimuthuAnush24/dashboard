'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { StatCard } from '@/components/ui/StatCard';
import { AppointmentCard } from '@/components/ui/AppointmentCard';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { BarChart } from '@/components/charts/BarChart';
import { TimeLog } from '@/types';

export const EmployeeDashboard: React.FC = () => {
  const { 
    appointments, 
    projects, 
    timeLogs, 
    currentUser,
    updateAppointment,
    updateProject,
    addTimeLog
  } = useApp();
  
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'projects' | 'timelog'>('overview');
  const [timeLogForm, setTimeLogForm] = useState({
    taskId: '',
    taskType: 'service' as 'service' | 'project',
    hours: 0,
    description: ''
  });

  // Filter employee's tasks
  const employeeAppointments = appointments.filter(
    apt => apt.assignedEmployeeId === currentUser?.id || apt.status === 'scheduled'
  );
  const employeeProjects = projects.filter(
    prj => prj.assignedEmployeeId === currentUser?.id || prj.status === 'approved'
  );
  const employeeTimeLogs = timeLogs.filter(log => log.employeeId === currentUser?.id);

  // Calculate stats
  const activeServices = employeeAppointments.filter(apt => apt.status === 'in-progress').length;
  const activeProjects = employeeProjects.filter(prj => prj.status === 'in-progress').length;
  const totalHoursThisWeek = employeeTimeLogs
    .filter(log => {
      const logDate = new Date(log.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return logDate >= weekAgo;
    })
    .reduce((sum, log) => sum + log.hours, 0);
  const completedTasks = employeeAppointments.filter(apt => apt.status === 'completed').length +
                         employeeProjects.filter(prj => prj.status === 'completed').length;

  const handleUpdateStatus = (type: 'appointment' | 'project', id: string, status: string, progress: number) => {
    if (type === 'appointment') {
      updateAppointment(id, { status: status as any, progress });
    } else {
      updateProject(id, { status: status as any, progress });
    }
  };

  const handleLogTime = () => {
    if (timeLogForm.taskId && timeLogForm.hours > 0) {
      const task = timeLogForm.taskType === 'service'
        ? appointments.find(a => a.id === timeLogForm.taskId)
        : projects.find(p => p.id === timeLogForm.taskId);

      if (task) {
        const newTimeLog: TimeLog = {
          id: `log-${Date.now()}`,
          employeeId: currentUser?.id || 'emp-001',
          employeeName: currentUser?.name || 'Employee',
          taskId: timeLogForm.taskId,
          taskType: timeLogForm.taskType,
          taskName: 'serviceName' in task ? task.serviceName : task.title,
          hours: timeLogForm.hours,
          date: new Date(),
          description: timeLogForm.description,
          status: 'logged'
        };
        addTimeLog(newTimeLog);
        setTimeLogForm({
          taskId: '',
          taskType: 'service',
          hours: 0,
          description: ''
        });
        alert('Time logged successfully!');
      }
    }
  };

  // Weekly time distribution
  const weeklyTimeData = [
    { label: 'Mon', value: 6, color: '#3b82f6' },
    { label: 'Tue', value: 8, color: '#3b82f6' },
    { label: 'Wed', value: 7, color: '#3b82f6' },
    { label: 'Thu', value: 9, color: '#3b82f6' },
    { label: 'Fri', value: 8, color: '#3b82f6' },
  ];

  // Task distribution
  const taskDistribution = [
    { label: 'Services', value: activeServices, color: '#10b981' },
    { label: 'Projects', value: activeProjects, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Employee Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, {currentUser?.name}!</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📊 Overview
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'appointments'
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📅 Services
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'projects'
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🔧 Projects
          </button>
          <button
            onClick={() => setActiveTab('timelog')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'timelog'
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            ⏱️ Time Log
          </button>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard
              title="Active Services"
              value={activeServices}
              icon="🔧"
              color="green"
            />
            <StatCard
              title="Active Projects"
              value={activeProjects}
              icon="⚙️"
              color="purple"
            />
            <StatCard
              title="Hours This Week"
              value={totalHoursThisWeek.toFixed(1)}
              icon="⏱️"
              color="blue"
            />
            <StatCard
              title="Completed Tasks"
              value={completedTasks}
              icon="✅"
              color="orange"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BarChart
              data={weeklyTimeData}
              title="Hours Logged This Week"
              height={250}
            />
            <BarChart
              data={taskDistribution}
              title="Current Workload"
              height={250}
            />
          </div>

          {/* Upcoming Tasks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Upcoming Appointments</h2>
              <div className="space-y-4">
                {employeeAppointments.filter(apt => apt.status === 'scheduled').slice(0, 3).map(appointment => (
                  <AppointmentCard key={appointment.id} appointment={appointment} />
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">In Progress</h2>
              <div className="space-y-4">
                {employeeAppointments.filter(apt => apt.status === 'in-progress').slice(0, 3).map(appointment => (
                  <AppointmentCard key={appointment.id} appointment={appointment} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Service Appointments</h2>
            
            {/* Scheduled */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">📅 Scheduled</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employeeAppointments.filter(apt => apt.status === 'scheduled').map(appointment => (
                  <div key={appointment.id} className="relative">
                    <AppointmentCard appointment={appointment} />
                    <button
                      onClick={() => handleUpdateStatus('appointment', appointment.id, 'in-progress', 10)}
                      className="absolute bottom-2 right-2 bg-green-600 text-white px-3 py-1 rounded-md text-sm hover:bg-green-700"
                    >
                      Start Work
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* In Progress */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">⚙️ In Progress</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employeeAppointments.filter(apt => apt.status === 'in-progress').map(appointment => (
                  <div key={appointment.id}>
                    <AppointmentCard appointment={appointment} />
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => handleUpdateStatus('appointment', appointment.id, 'in-progress', Math.min(appointment.progress + 25, 100))}
                        className="flex-1 bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700"
                      >
                        Update Progress
                      </button>
                      {appointment.progress >= 100 && (
                        <button
                          onClick={() => handleUpdateStatus('appointment', appointment.id, 'completed', 100)}
                          className="flex-1 bg-green-600 text-white px-3 py-1 rounded-md text-sm hover:bg-green-700"
                        >
                          Complete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">✅ Completed</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employeeAppointments.filter(apt => apt.status === 'completed').slice(0, 6).map(appointment => (
                  <AppointmentCard key={appointment.id} appointment={appointment} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Vehicle Modification Projects</h2>
            
            {/* Approved/Ready to Start */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">✨ Ready to Start</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employeeProjects.filter(prj => prj.status === 'approved').map(project => (
                  <div key={project.id} className="relative">
                    <ProjectCard project={project} />
                    <button
                      onClick={() => handleUpdateStatus('project', project.id, 'in-progress', 5)}
                      className="absolute bottom-2 right-2 bg-purple-600 text-white px-3 py-1 rounded-md text-sm hover:bg-purple-700"
                    >
                      Start Project
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* In Progress */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">🔨 In Progress</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employeeProjects.filter(prj => prj.status === 'in-progress').map(project => (
                  <div key={project.id}>
                    <ProjectCard project={project} />
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => handleUpdateStatus('project', project.id, 'in-progress', Math.min(project.progress + 20, 100))}
                        className="flex-1 bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700"
                      >
                        Update Progress
                      </button>
                      {project.progress >= 100 && (
                        <button
                          onClick={() => handleUpdateStatus('project', project.id, 'completed', 100)}
                          className="flex-1 bg-green-600 text-white px-3 py-1 rounded-md text-sm hover:bg-green-700"
                        >
                          Complete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">✅ Completed</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employeeProjects.filter(prj => prj.status === 'completed').slice(0, 6).map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Time Log Tab */}
      {activeTab === 'timelog' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Log Time Form */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Log Time</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Task Type</label>
                  <select
                    value={timeLogForm.taskType}
                    onChange={(e) => setTimeLogForm({...timeLogForm, taskType: e.target.value as 'service' | 'project', taskId: ''})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="service">Service Appointment</option>
                    <option value="project">Project</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Task</label>
                  <select
                    value={timeLogForm.taskId}
                    onChange={(e) => setTimeLogForm({...timeLogForm, taskId: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="">-- Select a task --</option>
                    {timeLogForm.taskType === 'service' 
                      ? employeeAppointments.map(apt => (
                          <option key={apt.id} value={apt.id}>
                            {apt.serviceName} - {apt.customerName}
                          </option>
                        ))
                      : employeeProjects.map(prj => (
                          <option key={prj.id} value={prj.id}>
                            {prj.title} - {prj.customerName}
                          </option>
                        ))
                    }
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hours Worked</label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={timeLogForm.hours}
                    onChange={(e) => setTimeLogForm({...timeLogForm, hours: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., 2.5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={timeLogForm.description}
                    onChange={(e) => setTimeLogForm({...timeLogForm, description: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    rows={4}
                    placeholder="What did you work on?"
                  />
                </div>

                <button
                  onClick={handleLogTime}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700"
                >
                  Log Time
                </button>
              </div>
            </div>

            {/* Recent Time Logs */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Time Logs</h2>
              
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {employeeTimeLogs.length > 0 ? (
                  employeeTimeLogs.map(log => (
                    <div key={log.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-800">{log.taskName}</h3>
                          <p className="text-sm text-gray-600">
                            {log.taskType === 'service' ? '🔧 Service' : '⚙️ Project'}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          log.status === 'approved' 
                            ? 'bg-green-100 text-green-800'
                            : log.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {log.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{log.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                          📅 {new Date(log.date).toLocaleDateString()}
                        </span>
                        <span className="font-semibold text-blue-600">
                          ⏱️ {log.hours}h
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    No time logs yet
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
