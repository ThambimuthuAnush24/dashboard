'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  UserRole, 
  UserProfile, 
  Appointment, 
  Project, 
  TimeLog, 
  Service,
  ServiceAnalytics,
  EmployeeWorkload,
  DashboardStats
} from '@/types';
import {
  mockAppointments,
  mockProjects,
  mockTimeLogs,
  mockUsers,
  mockServiceAnalytics,
  mockEmployeeWorkload,
  mockDashboardStats,
  defaultServices
} from '@/data/mockData';

interface AppContextType {
  // Current User
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentUser: UserProfile | null;
  
  // Data
  appointments: Appointment[];
  projects: Project[];
  timeLogs: TimeLog[];
  services: Service[];
  serviceAnalytics: ServiceAnalytics[];
  employeeWorkload: EmployeeWorkload[];
  dashboardStats: DashboardStats;
  
  // Actions
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  addTimeLog: (timeLog: TimeLog) => void;
  addService: (service: Service) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('user');
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [timeLogs, setTimeLogs] = useState<TimeLog[]>(mockTimeLogs);
  const [services, setServices] = useState<Service[]>(defaultServices);
  const [serviceAnalytics] = useState<ServiceAnalytics[]>(mockServiceAnalytics);
  const [employeeWorkload] = useState<EmployeeWorkload[]>(mockEmployeeWorkload);
  const [dashboardStats] = useState<DashboardStats>(mockDashboardStats);

  // Get current user based on role
  const currentUser = mockUsers.find(user => user.role === currentRole) || null;

  const addAppointment = (appointment: Appointment) => {
    setAppointments(prev => [...prev, appointment]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(prev =>
      prev.map(apt => (apt.id === id ? { ...apt, ...updates } : apt))
    );
  };

  const addProject = (project: Project) => {
    setProjects(prev => [...prev, project]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev =>
      prev.map(prj => (prj.id === id ? { ...prj, ...updates } : prj))
    );
  };

  const addTimeLog = (timeLog: TimeLog) => {
    setTimeLogs(prev => [...prev, timeLog]);
  };

  const addService = (service: Service) => {
    setServices(prev => [...prev, service]);
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        currentUser,
        appointments,
        projects,
        timeLogs,
        services,
        serviceAnalytics,
        employeeWorkload,
        dashboardStats,
        addAppointment,
        updateAppointment,
        addProject,
        updateProject,
        addTimeLog,
        addService,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
