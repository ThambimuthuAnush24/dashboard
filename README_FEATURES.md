# AutoMobile Service Management System

A comprehensive role-based dashboard for managing automobile services, built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

### 🎭 Role-Based Access Control
The system supports three distinct user roles, each with a customized dashboard:

#### 👤 Customer Dashboard
- **Service Selection**
  - Choose from 10 default services (Oil Change, Brake Service, Tire Rotation, Engine Replacement, etc.)
  - Create custom/manual services with personalized requirements
- **Appointment Booking**
  - Book appointments for default or custom services
  - View real-time service analytics and trends
  - Track appointment progress
- **Modification Requests**
  - Submit vehicle modification project requests
  - Set priority levels (Low, Medium, High)
  - Track project status and progress
- **Real-time Analytics**
  - Line charts for booking trends
  - Bar charts for service completion stats
  - Pie charts for customer satisfaction ratings
- **Progress Tracking**
  - View all appointments and their current status
  - Monitor service/project completion in real-time

#### 🔧 Employee Dashboard
- **Task Management**
  - View scheduled appointments
  - Access approved modification projects
  - Update task progress and status
- **Time Logging**
  - Log hours worked on services and projects
  - Track weekly and daily time distribution
  - Submit time logs for approval
- **Workload Overview**
  - Visual charts showing active services vs projects
  - Weekly hour distribution graphs
  - Completed task tracking
- **Status Updates**
  - Start, update, and complete services
  - Mark appointments as in-progress or completed
  - Update project progress incrementally

#### 👔 Manager/Admin Dashboard
- **Complete System Monitoring**
  - Overview of all appointments, services, and projects
  - Real-time statistics and KPIs
  - Employee utilization tracking
- **Analytics & Reporting**
  - Service performance metrics
  - Revenue analytics by service type
  - Monthly trends and completions
  - Employee workload comparison
  - Task distribution visualization
- **Project Request Management**
  - Review and approve/reject modification requests
  - Set project priorities
  - Assign employees to projects
- **Employee Performance**
  - Track individual employee workload
  - Monitor hours logged and efficiency
  - Approve or reject time log entries
  - View completed tasks per employee
- **Service Analytics**
  - Service completion rates
  - Average completion times
  - Customer satisfaction ratings
  - Revenue per service

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Charts**: Custom SVG-based charts (Bar, Line, Pie)

## Project Structure

```
dashboard/
├── app/
│   ├── layout.tsx          # Root layout with AppProvider
│   ├── page.tsx            # Main page with role switching
│   └── globals.css         # Global styles
├── components/
│   ├── RoleSelector.tsx    # Role selection UI
│   ├── dashboards/
│   │   ├── UserDashboard.tsx      # Customer dashboard
│   │   ├── EmployeeDashboard.tsx  # Employee dashboard
│   │   └── ManagerDashboard.tsx   # Manager dashboard
│   ├── ui/
│   │   ├── StatCard.tsx           # Statistics card component
│   │   ├── ServiceCard.tsx        # Service selection card
│   │   ├── AppointmentCard.tsx    # Appointment display card
│   │   └── ProjectCard.tsx        # Project display card
│   └── charts/
│       ├── BarChart.tsx           # Bar chart component
│       ├── LineChart.tsx          # Line chart component
│       └── PieChart.tsx           # Pie chart component
├── context/
│   └── AppContext.tsx      # Global state management
├── data/
│   └── mockData.ts         # Mock data for testing
└── types/
    └── index.ts            # TypeScript type definitions
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the dashboard directory:
```bash
cd dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Switching Roles
1. Use the role selector at the top of the page
2. Click on Customer, Employee, or Manager
3. The dashboard will instantly switch to show role-specific features

### Customer Workflow
1. Select a role: **Customer**
2. Choose **Book Service** tab
3. Select either Default Services or Custom Service
4. For default services:
   - Click on a service card
   - View analytics for that service
   - Fill in vehicle details
   - Select appointment date/time
   - Confirm booking
5. For custom services:
   - Enter service name and description
   - Set estimated time and budget
   - Create the service

### Employee Workflow
1. Select a role: **Employee**
2. View **Overview** for workload summary
3. Go to **Services** or **Projects** tab
4. Click "Start Work" on scheduled items
5. Update progress as work continues
6. Use **Time Log** tab to record hours worked

### Manager Workflow
1. Select a role: **Manager**
2. View **Overview** for system-wide statistics
3. Check **Services** tab for performance metrics
4. Review **Employees** tab for team performance
5. Monitor **Projects** for ongoing work
6. Approve/reject requests in **Requests** tab

## Key Features Explained

### Real-time Analytics
- Line charts show trends over time
- Bar charts compare different metrics
- Pie charts display distributions
- All charts are interactive and responsive

### Progress Tracking
- Visual progress bars on all tasks
- Percentage-based completion tracking
- Status badges (Scheduled, In-Progress, Completed)

### State Management
- React Context API for global state
- Real-time updates across components
- Persistent data during session

### Responsive Design
- Mobile-friendly interface
- Grid layouts adapt to screen size
- Touch-friendly buttons and controls

## Future Enhancements

- [ ] Backend API integration
- [ ] User authentication and authorization
- [ ] Real-time notifications
- [ ] Email notifications for appointments
- [ ] Payment processing
- [ ] Invoice generation
- [ ] Customer history tracking
- [ ] Advanced reporting and export features
- [ ] Mobile app version

## Contributing

This is an enterprise application assignment. For questions or issues, please contact the development team.

## License

This project is part of an enterprise application development assignment.
