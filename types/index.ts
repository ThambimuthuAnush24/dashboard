// User Roles
export type UserRole = 'user' | 'employee' | 'manager';

// Service Types
export interface Service {
  id: string;
  name: string;
  description: string;
  estimatedTime: number; // in hours
  price: number;
  category: 'default' | 'manual';
  status?: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  icon?: string;
}

// Default Services
export interface DefaultService extends Service {
  category: 'default';
  icon?: string;
}

// Appointment
export interface Appointment {
  id: string;
  customerId: string;
  customerName: string;
  vehicleInfo: {
    make: string;
    model: string;
    year: number;
    licensePlate: string;
  };
  serviceId: string;
  serviceName: string;
  appointmentDate: Date;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  assignedEmployeeId?: string;
  assignedEmployeeName?: string;
  progress: number; // 0-100
  notes?: string;
  createdAt: Date;
}

// Project (Modification Request)
export interface Project {
  id: string;
  customerId: string;
  customerName: string;
  vehicleInfo: {
    make: string;
    model: string;
    year: number;
    licensePlate: string;
  };
  title: string;
  description: string;
  status: 'requested' | 'approved' | 'in-progress' | 'completed' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  estimatedCost: number;
  estimatedTime: number; // in hours
  assignedEmployeeId?: string;
  assignedEmployeeName?: string;
  progress: number; // 0-100
  createdAt: Date;
  startDate?: Date;
  completionDate?: Date;
}

// Time Log
export interface TimeLog {
  id: string;
  employeeId: string;
  employeeName: string;
  taskId: string; // appointment or project id
  taskType: 'service' | 'project';
  taskName: string;
  hours: number;
  date: Date;
  description: string;
  status: 'logged' | 'approved' | 'rejected';
}

// User Profile
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phoneNumber?: string;
}

// Analytics Data
export interface ServiceAnalytics {
  serviceId: string;
  serviceName: string;
  totalBookings: number;
  completedBookings: number;
  inProgressBookings: number;
  averageCompletionTime: number;
  revenue: number;
  customerSatisfaction: number;
}

export interface EmployeeWorkload {
  employeeId: string;
  employeeName: string;
  activeServices: number;
  activeProjects: number;
  totalHoursLogged: number;
  completedTasks: number;
  efficiency: number;
}

// Dashboard Stats
export interface DashboardStats {
  totalAppointments: number;
  pendingAppointments: number;
  inProgressServices: number;
  completedToday: number;
  totalRevenue: number;
  activeProjects: number;
  totalCustomers: number;
  employeeUtilization: number;
}
