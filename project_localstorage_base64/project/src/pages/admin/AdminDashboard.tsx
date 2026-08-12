import React from 'react';
import { 
  Building2, 
  Home, 
  MessageSquare, 
  TrendingUp, 
  Users, 
  Calendar,
  Award,
  Clock
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

const AdminDashboard = () => {
  const { stats, recentActivity, projects, flats, enquiries } = useAdmin();

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      icon: Building2,
      color: 'bg-blue-500',
      change: '+2 this month'
    },
    {
      title: 'Completed Projects',
      value: stats.completedProjects,
      icon: Award,
      color: 'bg-green-500',
      change: '+1 this week'
    },
    {
      title: 'Available Flats',
      value: stats.availableFlats,
      icon: Home,
      color: 'bg-purple-500',
      change: '3 new listings'
    },
    {
      title: 'Total Enquiries',
      value: stats.totalEnquiries,
      icon: MessageSquare,
      color: 'bg-orange-500',
      change: '+5 today'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'project':
        return Building2;
      case 'flat':
        return Home;
      case 'enquiry':
        return MessageSquare;
      default:
        return Calendar;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'project':
        return 'bg-blue-100 text-blue-600';
      case 'flat':
        return 'bg-purple-100 text-purple-600';
      case 'enquiry':
        return 'bg-orange-100 text-orange-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your business.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`${card.color} p-3 rounded-lg`}>
                <card.icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm text-gray-500">{card.change}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
            <p className="text-gray-600 text-sm">{card.title}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-blue-600" />
                Recent Activity
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.slice(0, 6).map((activity) => {
                  const Icon = getActivityIcon(activity.type);
                  return (
                    <div key={activity.id} className="flex items-start space-x-4">
                      <div className={`p-2 rounded-lg ${getActivityColor(activity.type)}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-900 text-sm">{activity.message}</p>
                        <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          {/* Project Status */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
              Project Status
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Completed</span>
                <span className="font-semibold text-green-600">
                  {projects.filter(p => p.status === 'completed').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">In Progress</span>
                <span className="font-semibold text-blue-600">
                  {projects.filter(p => p.status === 'in-progress').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Planning</span>
                <span className="font-semibold text-orange-600">
                  {projects.filter(p => p.status === 'planning').length}
                </span>
              </div>
            </div>
          </div>

          {/* Flat Availability */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Home className="h-5 w-5 mr-2 text-purple-600" />
              Flat Status
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Available</span>
                <span className="font-semibold text-green-600">
                  {flats.filter(f => f.category === 'available').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Sold</span>
                <span className="font-semibold text-red-600">
                  {flats.filter(f => f.category === 'sold').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Upcoming</span>
                <span className="font-semibold text-blue-600">
                  {flats.filter(f => f.category === 'upcoming').length}
                </span>
              </div>
            </div>
          </div>

          {/* Enquiry Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <MessageSquare className="h-5 w-5 mr-2 text-orange-600" />
              Enquiries
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">New</span>
                <span className="font-semibold text-orange-600">
                  {enquiries.filter(e => e.status === 'new').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Replied</span>
                <span className="font-semibold text-green-600">
                  {enquiries.filter(e => e.status === 'replied').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total</span>
                <span className="font-semibold text-blue-600">{enquiries.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;