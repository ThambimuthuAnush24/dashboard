import { 
  DefaultService, 
  Appointment, 
  Project, 
  TimeLog, 
  UserProfile,
  ServiceAnalytics,
  EmployeeWorkload,
  DashboardStats
} from '@/types';

// Default Services
export const defaultServices: DefaultService[] = [
  {
    id: 'srv-001',
    name: 'Oil Change',
    description: 'Complete engine oil and filter replacement',
    estimatedTime: 1,
    price: 49.99,
    category: 'default',
    icon: '🛢️'
  },
  {
    id: 'srv-002',
    name: 'Brake Service',
    description: 'Brake pad replacement and inspection',
    estimatedTime: 2,
    price: 149.99,
    category: 'default',
    icon: '🛑'
  },
  {
    id: 'srv-003',
    name: 'Tire Rotation',
    description: 'Rotate and balance all four tires',
    estimatedTime: 1,
    price: 39.99,
    category: 'default',
    icon: '🔄'
  },
  {
    id: 'srv-004',
    name: 'Engine Replacement',
    description: 'Complete engine replacement service',
    estimatedTime: 16,
    price: 3499.99,
    category: 'default',
    icon: '⚙️'
  },
  {
    id: 'srv-005',
    name: 'Transmission Service',
    description: 'Transmission fluid change and inspection',
    estimatedTime: 2.5,
    price: 199.99,
    category: 'default',
    icon: '🔧'
  },
  {
    id: 'srv-006',
    name: 'Battery Replacement',
    description: 'Battery testing and replacement',
    estimatedTime: 0.5,
    price: 129.99,
    category: 'default',
    icon: '🔋'
  },
  {
    id: 'srv-007',
    name: 'AC Service',
    description: 'Air conditioning system check and recharge',
    estimatedTime: 1.5,
    price: 89.99,
    category: 'default',
    icon: '❄️'
  },
  {
    id: 'srv-008',
    name: 'Wheel Alignment',
    description: 'Four-wheel alignment service',
    estimatedTime: 1,
    price: 79.99,
    category: 'default',
    icon: '⚖️'
  },
  {
    id: 'srv-009',
    name: 'Full Inspection',
    description: 'Comprehensive vehicle inspection',
    estimatedTime: 2,
    price: 99.99,
    category: 'default',
    icon: '🔍'
  },
  {
    id: 'srv-010',
    name: 'Coolant Flush',
    description: 'Engine coolant system flush and refill',
    estimatedTime: 1,
    price: 69.99,
    category: 'default',
    icon: '💧'
  }
];

// Mock Appointments
export const mockAppointments: Appointment[] = [
  {
    id: 'apt-001',
    customerId: 'usr-001',
    customerName: 'John Doe',
    vehicleInfo: {
      make: 'Toyota',
      model: 'Camry',
      year: 2020,
      licensePlate: 'ABC-1234'
    },
    serviceId: 'srv-001',
    serviceName: 'Oil Change',
    appointmentDate: new Date('2025-11-01T10:00:00'),
    status: 'scheduled',
    assignedEmployeeId: 'emp-001',
    assignedEmployeeName: 'Mike Johnson',
    progress: 0,
    createdAt: new Date('2025-10-25')
  },
  {
    id: 'apt-002',
    customerId: 'usr-002',
    customerName: 'Jane Smith',
    vehicleInfo: {
      make: 'Honda',
      model: 'Civic',
      year: 2019,
      licensePlate: 'XYZ-5678'
    },
    serviceId: 'srv-002',
    serviceName: 'Brake Service',
    appointmentDate: new Date('2025-10-31T14:00:00'),
    status: 'in-progress',
    assignedEmployeeId: 'emp-002',
    assignedEmployeeName: 'Sarah Williams',
    progress: 45,
    createdAt: new Date('2025-10-20')
  },
  {
    id: 'apt-003',
    customerId: 'usr-003',
    customerName: 'Bob Anderson',
    vehicleInfo: {
      make: 'Ford',
      model: 'F-150',
      year: 2021,
      licensePlate: 'DEF-9012'
    },
    serviceId: 'srv-009',
    serviceName: 'Full Inspection',
    appointmentDate: new Date('2025-10-31T09:00:00'),
    status: 'completed',
    assignedEmployeeId: 'emp-001',
    assignedEmployeeName: 'Mike Johnson',
    progress: 100,
    createdAt: new Date('2025-10-22')
  }
];

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: 'prj-001',
    customerId: 'usr-001',
    customerName: 'John Doe',
    vehicleInfo: {
      make: 'Toyota',
      model: 'Camry',
      year: 2020,
      licensePlate: 'ABC-1234'
    },
    title: 'Custom Exhaust System',
    description: 'Install performance exhaust system with headers',
    status: 'in-progress',
    priority: 'medium',
    estimatedCost: 1200,
    estimatedTime: 8,
    assignedEmployeeId: 'emp-003',
    assignedEmployeeName: 'David Martinez',
    progress: 60,
    createdAt: new Date('2025-10-15'),
    startDate: new Date('2025-10-20')
  },
  {
    id: 'prj-002',
    customerId: 'usr-004',
    customerName: 'Emily Davis',
    vehicleInfo: {
      make: 'BMW',
      model: 'M3',
      year: 2022,
      licensePlate: 'GHI-3456'
    },
    title: 'Turbo Upgrade',
    description: 'Upgrade turbocharger and ECU tuning',
    status: 'approved',
    priority: 'high',
    estimatedCost: 5500,
    estimatedTime: 20,
    assignedEmployeeId: 'emp-002',
    assignedEmployeeName: 'Sarah Williams',
    progress: 0,
    createdAt: new Date('2025-10-28')
  }
];

// Mock Time Logs
export const mockTimeLogs: TimeLog[] = [
  {
    id: 'log-001',
    employeeId: 'emp-001',
    employeeName: 'Mike Johnson',
    taskId: 'apt-003',
    taskType: 'service',
    taskName: 'Full Inspection',
    hours: 2,
    date: new Date('2025-10-31'),
    description: 'Completed comprehensive vehicle inspection',
    status: 'approved'
  },
  {
    id: 'log-002',
    employeeId: 'emp-002',
    employeeName: 'Sarah Williams',
    taskId: 'apt-002',
    taskType: 'service',
    taskName: 'Brake Service',
    hours: 1.5,
    date: new Date('2025-10-31'),
    description: 'Replaced front brake pads',
    status: 'logged'
  },
  {
    id: 'log-003',
    employeeId: 'emp-003',
    employeeName: 'David Martinez',
    taskId: 'prj-001',
    taskType: 'project',
    taskName: 'Custom Exhaust System',
    hours: 4,
    date: new Date('2025-10-30'),
    description: 'Installed headers and mid-pipe',
    status: 'approved'
  }
];

// Mock Users
export const mockUsers: UserProfile[] = [
  {
    id: 'usr-001',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'user',
    phoneNumber: '555-0101'
  },
  {
    id: 'emp-001',
    name: 'Mike Johnson',
    email: 'mike@autoshop.com',
    role: 'employee',
    phoneNumber: '555-0201'
  },
  {
    id: 'emp-002',
    name: 'Sarah Williams',
    email: 'sarah@autoshop.com',
    role: 'employee',
    phoneNumber: '555-0202'
  },
  {
    id: 'emp-003',
    name: 'David Martinez',
    email: 'david@autoshop.com',
    role: 'employee',
    phoneNumber: '555-0203'
  },
  {
    id: 'mgr-001',
    name: 'Lisa Anderson',
    email: 'lisa@autoshop.com',
    role: 'manager',
    phoneNumber: '555-0301'
  }
];

// Mock Service Analytics
export const mockServiceAnalytics: ServiceAnalytics[] = [
  {
    serviceId: 'srv-001',
    serviceName: 'Oil Change',
    totalBookings: 145,
    completedBookings: 142,
    inProgressBookings: 3,
    averageCompletionTime: 0.9,
    revenue: 7098.58,
    customerSatisfaction: 4.8
  },
  {
    serviceId: 'srv-002',
    serviceName: 'Brake Service',
    totalBookings: 78,
    completedBookings: 74,
    inProgressBookings: 4,
    averageCompletionTime: 2.1,
    revenue: 11099.26,
    customerSatisfaction: 4.6
  },
  {
    serviceId: 'srv-004',
    serviceName: 'Engine Replacement',
    totalBookings: 12,
    completedBookings: 10,
    inProgressBookings: 2,
    averageCompletionTime: 17.5,
    revenue: 34999.90,
    customerSatisfaction: 4.9
  }
];

// Mock Employee Workload
export const mockEmployeeWorkload: EmployeeWorkload[] = [
  {
    employeeId: 'emp-001',
    employeeName: 'Mike Johnson',
    activeServices: 5,
    activeProjects: 1,
    totalHoursLogged: 38,
    completedTasks: 12,
    efficiency: 92
  },
  {
    employeeId: 'emp-002',
    employeeName: 'Sarah Williams',
    activeServices: 4,
    activeProjects: 2,
    totalHoursLogged: 42,
    completedTasks: 10,
    efficiency: 88
  },
  {
    employeeId: 'emp-003',
    employeeName: 'David Martinez',
    activeServices: 3,
    activeProjects: 3,
    totalHoursLogged: 45,
    completedTasks: 8,
    efficiency: 85
  }
];

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalAppointments: 245,
  pendingAppointments: 18,
  inProgressServices: 12,
  completedToday: 8,
  totalRevenue: 125450.75,
  activeProjects: 15,
  totalCustomers: 342,
  employeeUtilization: 87
};
