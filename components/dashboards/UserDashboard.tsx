'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { StatCard } from '@/components/ui/StatCard';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { AppointmentCard } from '@/components/ui/AppointmentCard';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { BarChart } from '@/components/charts/BarChart';
import { LineChart } from '@/components/charts/LineChart';
import { PieChart } from '@/components/charts/PieChart';
import { Service, Appointment, Project } from '@/types';

export const UserDashboard: React.FC = () => {
  const { services, appointments, projects, addAppointment, addProject, addService } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'book' | 'projects'>('overview');
  const [serviceType, setServiceType] = useState<'default' | 'manual'>('default');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  
  // Filter user's appointments (in real app, filter by user ID)
  const userAppointments = appointments.slice(0, 3);
  const userProjects = projects.slice(0, 2);
  
  // Custom service form state
  const [customService, setCustomService] = useState({
    name: '',
    description: '',
    estimatedTime: 1,
    price: 0
  });

  // Appointment booking form
  const [appointmentForm, setAppointmentForm] = useState({
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: new Date().getFullYear(),
    licensePlate: '',
    appointmentDate: '',
    notes: ''
  });

  // Project request form
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: new Date().getFullYear(),
    licensePlate: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  const handleServiceSelect = (serviceId: string) => {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      setSelectedService(service);
      setShowAnalytics(true);
    }
  };

  const handleCreateCustomService = () => {
    if (customService.name && customService.description) {
      const newService: Service = {
        id: `srv-custom-${Date.now()}`,
        category: 'manual',
        ...customService,
        status: 'pending'
      };
      addService(newService);
      setCustomService({ name: '', description: '', estimatedTime: 1, price: 0 });
      alert('Custom service created successfully!');
    }
  };

  const handleBookAppointment = () => {
    if (selectedService && appointmentForm.vehicleMake && appointmentForm.appointmentDate) {
      const newAppointment: Appointment = {
        id: `apt-${Date.now()}`,
        customerId: 'usr-001',
        customerName: 'John Doe',
        vehicleInfo: {
          make: appointmentForm.vehicleMake,
          model: appointmentForm.vehicleModel,
          year: appointmentForm.vehicleYear,
          licensePlate: appointmentForm.licensePlate
        },
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        appointmentDate: new Date(appointmentForm.appointmentDate),
        status: 'scheduled',
        progress: 0,
        notes: appointmentForm.notes,
        createdAt: new Date()
      };
      addAppointment(newAppointment);
      setAppointmentForm({
        vehicleMake: '',
        vehicleModel: '',
        vehicleYear: new Date().getFullYear(),
        licensePlate: '',
        appointmentDate: '',
        notes: ''
      });
      setSelectedService(null);
      setActiveTab('overview');
      alert('Appointment booked successfully!');
    }
  };

  const handleRequestModification = () => {
    if (projectForm.title && projectForm.description && projectForm.vehicleMake) {
      const newProject: Project = {
        id: `prj-${Date.now()}`,
        customerId: 'usr-001',
        customerName: 'John Doe',
        vehicleInfo: {
          make: projectForm.vehicleMake,
          model: projectForm.vehicleModel,
          year: projectForm.vehicleYear,
          licensePlate: projectForm.licensePlate
        },
        title: projectForm.title,
        description: projectForm.description,
        status: 'requested',
        priority: projectForm.priority,
        estimatedCost: 0,
        estimatedTime: 0,
        progress: 0,
        createdAt: new Date()
      };
      addProject(newProject);
      setProjectForm({
        title: '',
        description: '',
        vehicleMake: '',
        vehicleModel: '',
        vehicleYear: new Date().getFullYear(),
        licensePlate: '',
        priority: 'medium'
      });
      setActiveTab('overview');
      alert('Modification request submitted successfully!');
    }
  };

  // Analytics data for selected service
  const getServiceAnalytics = () => {
    if (!selectedService) return null;
    
    return {
      bookingTrends: [
        { label: 'Jan', value: 12 },
        { label: 'Feb', value: 15 },
        { label: 'Mar', value: 18 },
        { label: 'Apr', value: 14 },
        { label: 'May', value: 20 },
        { label: 'Jun', value: 22 }
      ],
      completionStats: [
        { label: 'Completed', value: 145, color: '#10b981' },
        { label: 'In Progress', value: 8, color: '#f59e0b' },
        { label: 'Scheduled', value: 12, color: '#3b82f6' }
      ],
      satisfactionRate: [
        { label: '5 Stars', value: 78, color: '#10b981' },
        { label: '4 Stars', value: 15, color: '#84cc16' },
        { label: '3 Stars', value: 5, color: '#f59e0b' },
        { label: '2 Stars', value: 2, color: '#ef4444' }
      ]
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Customer Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your vehicle services and track progress</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📊 Overview
          </button>
          <button
            onClick={() => setActiveTab('book')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'book'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📅 Book Service
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'projects'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🔧 Modifications
          </button>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard
              title="Active Appointments"
              value={userAppointments.length}
              icon="📅"
              color="blue"
            />
            <StatCard
              title="In Progress"
              value={userAppointments.filter(a => a.status === 'in-progress').length}
              icon="⚙️"
              color="orange"
            />
            <StatCard
              title="Completed"
              value={userAppointments.filter(a => a.status === 'completed').length}
              icon="✅"
              color="green"
            />
            <StatCard
              title="Projects"
              value={userProjects.length}
              icon="🔧"
              color="purple"
            />
          </div>

          {/* Appointments and Projects */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">My Appointments</h2>
              <div className="space-y-4">
                {userAppointments.length > 0 ? (
                  userAppointments.map(appointment => (
                    <AppointmentCard key={appointment.id} appointment={appointment} />
                  ))
                ) : (
                  <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <p className="text-gray-500">No appointments yet</p>
                    <button
                      onClick={() => setActiveTab('book')}
                      className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                    >
                      Book an Appointment
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">My Projects</h2>
              <div className="space-y-4">
                {userProjects.length > 0 ? (
                  userProjects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                  ))
                ) : (
                  <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <p className="text-gray-500">No modification requests</p>
                    <button
                      onClick={() => setActiveTab('projects')}
                      className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
                    >
                      Request Modification
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Book Service Tab */}
      {activeTab === 'book' && (
        <>
          {/* Service Type Selector */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setServiceType('default')}
              className={`flex-1 p-4 rounded-lg border-2 font-medium transition-all ${
                serviceType === 'default'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
              }`}
            >
              📋 Default Services
            </button>
            <button
              onClick={() => setServiceType('manual')}
              className={`flex-1 p-4 rounded-lg border-2 font-medium transition-all ${
                serviceType === 'manual'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
              }`}
            >
              ✏️ Custom Service
            </button>
          </div>

          {serviceType === 'default' ? (
            <>
              {/* Default Services - Dropdown Selection */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Select a Service</h2>
                <p className="text-gray-600 mb-4">Choose from our available services</p>
                
                <select
                  value={selectedService?.id || ''}
                  onChange={(e) => {
                    const service = services.find(s => s.id === e.target.value);
                    if (service) {
                      setSelectedService(service);
                      setShowAnalytics(true);
                    }
                  }}
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white cursor-pointer transition-all hover:border-gray-400"
                >
                  <option value="">-- Select a service --</option>
                  {services.filter(s => s.category === 'default').map(service => (
                    <option key={service.id} value={service.id}>
                      {service.icon} {service.name} - ${service.price.toFixed(2)} ({service.estimatedTime}h)
                    </option>
                  ))}
                </select>

                {selectedService && !showAnalytics && (
                  <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                    <div className="flex items-start gap-4">
                      <span className="text-4xl">{selectedService.icon}</span>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg mb-1">{selectedService.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{selectedService.description}</p>
                        <div className="flex gap-4 text-sm">
                          <span className="text-green-600 font-semibold">💰 ${selectedService.price.toFixed(2)}</span>
                          <span className="text-gray-600">⏱️ {selectedService.estimatedTime}h</span>
                        </div>
                        <button
                          onClick={() => setShowAnalytics(true)}
                          className="mt-3 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          View Analytics & Book
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Analytics Modal */}
              {showAnalytics && selectedService && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800">{selectedService.name}</h2>
                        <p className="text-gray-600">{selectedService.description}</p>
                      </div>
                      <button
                        onClick={() => setShowAnalytics(false)}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                      >
                        ×
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <LineChart
                        data={getServiceAnalytics()!.bookingTrends}
                        title="Booking Trends (Last 6 Months)"
                        color="#3b82f6"
                      />
                      <BarChart
                        data={getServiceAnalytics()!.completionStats}
                        title="Service Status Distribution"
                      />
                    </div>

                    <div className="mb-6">
                      <PieChart
                        data={getServiceAnalytics()!.satisfactionRate}
                        title="Customer Satisfaction Ratings"
                      />
                    </div>

                    {/* Booking Form */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-bold text-gray-800 mb-4">Book This Service</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Vehicle Make"
                          value={appointmentForm.vehicleMake}
                          onChange={(e) => setAppointmentForm({...appointmentForm, vehicleMake: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Vehicle Model"
                          value={appointmentForm.vehicleModel}
                          onChange={(e) => setAppointmentForm({...appointmentForm, vehicleModel: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg"
                        />
                        <input
                          type="number"
                          placeholder="Year"
                          value={appointmentForm.vehicleYear}
                          onChange={(e) => setAppointmentForm({...appointmentForm, vehicleYear: parseInt(e.target.value)})}
                          className="px-4 py-2 border border-gray-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="License Plate"
                          value={appointmentForm.licensePlate}
                          onChange={(e) => setAppointmentForm({...appointmentForm, licensePlate: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg"
                        />
                        <input
                          type="datetime-local"
                          value={appointmentForm.appointmentDate}
                          onChange={(e) => setAppointmentForm({...appointmentForm, appointmentDate: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg md:col-span-2"
                        />
                        <textarea
                          placeholder="Additional Notes"
                          value={appointmentForm.notes}
                          onChange={(e) => setAppointmentForm({...appointmentForm, notes: e.target.value})}
                          className="px-4 py-2 border border-gray-300 rounded-lg md:col-span-2"
                          rows={3}
                        />
                      </div>
                      <div className="flex gap-4 mt-4">
                        <button
                          onClick={handleBookAppointment}
                          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700"
                        >
                          Confirm Booking
                        </button>
                        <button
                          onClick={() => {
                            setShowAnalytics(false);
                            setSelectedService(null);
                          }}
                          className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Custom Service Creation */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Create Custom Service</h2>
                <p className="text-gray-600 mb-6">Define your own service requirements</p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service Name</label>
                    <input
                      type="text"
                      placeholder="e.g., Custom Paint Job"
                      value={customService.name}
                      onChange={(e) => setCustomService({...customService, name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      placeholder="Describe what you need..."
                      value={customService.description}
                      onChange={(e) => setCustomService({...customService, description: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      rows={4}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Time (hours)</label>
                      <input
                        type="number"
                        min="0.5"
                        step="0.5"
                        value={customService.estimatedTime}
                        onChange={(e) => setCustomService({...customService, estimatedTime: parseFloat(e.target.value)})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Budget ($)</label>
                      <input
                        type="number"
                        min="0"
                        step="10"
                        value={customService.price}
                        onChange={(e) => setCustomService({...customService, price: parseFloat(e.target.value)})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                  
                  <button
                    onClick={handleCreateCustomService}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 mt-4"
                  >
                    Create Service
                  </button>
                </div>
              </div>

              {/* Display Custom Services */}
              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Your Custom Services</h3>
                
                {services.filter(s => s.category === 'manual').length > 0 ? (
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <p className="text-gray-600 mb-4">Select from your custom services</p>
                    
                    <select
                      value={selectedService?.id || ''}
                      onChange={(e) => {
                        const service = services.find(s => s.id === e.target.value);
                        if (service) {
                          handleServiceSelect(service.id);
                        }
                      }}
                      className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white cursor-pointer transition-all hover:border-gray-400"
                    >
                      <option value="">-- Select a custom service --</option>
                      {services.filter(s => s.category === 'manual').map(service => (
                        <option key={service.id} value={service.id}>
                          {service.name} - ${service.price.toFixed(2)} ({service.estimatedTime}h)
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <p className="text-gray-500">No custom services created yet</p>
                    <p className="text-sm text-gray-400 mt-1">Create your first custom service above</p>
                  </div>
                )}
              </div>
            </>
          )}
        </>
      )}

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Request Vehicle Modification</h2>
          <p className="text-gray-600 mb-6">Submit a custom project request for your vehicle</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Project Title</label>
              <input
                type="text"
                placeholder="e.g., Engine Performance Upgrade"
                value={projectForm.title}
                onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                placeholder="Describe your modification requirements in detail..."
                value={projectForm.description}
                onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                rows={4}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Make</label>
                <input
                  type="text"
                  placeholder="Toyota"
                  value={projectForm.vehicleMake}
                  onChange={(e) => setProjectForm({...projectForm, vehicleMake: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Model</label>
                <input
                  type="text"
                  placeholder="Camry"
                  value={projectForm.vehicleModel}
                  onChange={(e) => setProjectForm({...projectForm, vehicleModel: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                <input
                  type="number"
                  value={projectForm.vehicleYear}
                  onChange={(e) => setProjectForm({...projectForm, vehicleYear: parseInt(e.target.value)})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">License Plate</label>
                <input
                  type="text"
                  placeholder="ABC-1234"
                  value={projectForm.licensePlate}
                  onChange={(e) => setProjectForm({...projectForm, licensePlate: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level</label>
              <select
                value={projectForm.priority}
                onChange={(e) => setProjectForm({...projectForm, priority: e.target.value as 'low' | 'medium' | 'high'})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            
            <button
              onClick={handleRequestModification}
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 mt-4"
            >
              Submit Modification Request
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
