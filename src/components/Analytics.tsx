import React from 'react';
import { TrendingUp, MessageSquare, ShoppingCart, Users, DollarSign } from 'lucide-react';

export const Analytics: React.FC = () => {
  const stats = [
    {
      name: 'Total Conversations',
      value: '142',
      change: '+12%',
      changeType: 'increase',
      icon: MessageSquare,
    },
    {
      name: 'Conversion Rate',
      value: '24.8%',
      change: '+5.2%',
      changeType: 'increase',
      icon: TrendingUp,
    },
    {
      name: 'Revenue Generated',
      value: '$3,249',
      change: '+18.3%',
      changeType: 'increase',
      icon: DollarSign,
    },
    {
      name: 'Active Customers',
      value: '89',
      change: '+8.1%',
      changeType: 'increase',
      icon: Users,
    },
  ];

  const recentSales = [
    { customer: 'Emma Wilson', product: 'Vintage Blue Dress', amount: 89.99, time: '2 hours ago' },
    { customer: 'Michael Chen', product: 'Silver Necklace', amount: 45.00, time: '4 hours ago' },
    { customer: 'Lisa Rodriguez', product: 'Cotton Tote', amount: 25.00, time: '1 day ago' },
    { customer: 'John Smith', product: 'Ceramic Mug', amount: 32.00, time: '2 days ago' },
  ];

  return (
    <div className="flex-1 p-6 bg-background overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-heading text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600 mt-1">Track your conversational commerce performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-surface rounded-lg shadow-card border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600 font-medium">{stat.change} from last month</p>
                </div>
                <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Conversation Volume Chart */}
        <div className="bg-surface rounded-lg shadow-card border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversation Volume</h3>
          <div className="space-y-4">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => {
              const value = Math.floor(Math.random() * 50) + 10;
              return (
                <div key={day} className="flex items-center">
                  <div className="w-20 text-sm text-gray-600">{day}</div>
                  <div className="flex-1 mx-3">
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${(value / 60) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="w-8 text-sm text-gray-900 font-medium">{value}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Channel Performance */}
        <div className="bg-surface rounded-lg shadow-card border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Channel Performance</h3>
          <div className="space-y-4">
            {[
              { channel: 'Instagram', conversations: 45, conversion: '28%', color: 'bg-pink-500' },
              { channel: 'WhatsApp', conversations: 38, conversion: '22%', color: 'bg-green-500' },
              { channel: 'Messenger', conversations: 32, conversion: '19%', color: 'bg-blue-500' },
              { channel: 'X (Twitter)', conversations: 27, conversion: '26%', color: 'bg-gray-800' },
            ].map((item) => (
              <div key={item.channel} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <span className="text-sm font-medium text-gray-900">{item.channel}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">{item.conversations} convos</span>
                  <span className="text-sm font-medium text-gray-900">{item.conversion}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Sales */}
      <div className="bg-surface rounded-lg shadow-card border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Sales</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Customer</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Product</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentSales.map((sale, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-sm text-gray-900">{sale.customer}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{sale.product}</td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">${sale.amount}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{sale.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};