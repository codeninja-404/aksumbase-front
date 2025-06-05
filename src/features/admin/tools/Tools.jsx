import React, { useState } from 'react';
import {
  Cog6ToothIcon,
  DocumentTextIcon,
  ArrowPathIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  UserGroupIcon,
  BellIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';

const Tools = () => {
  const [activeTab, setActiveTab] = useState('utilities');

  const tabs = [
    { id: 'utilities', name: 'Utilities' },
    { id: 'backup', name: 'Backup & Restore' },
    { id: 'maintenance', name: 'Maintenance' },
    { id: 'logs', name: 'System Logs' },
  ];

  const tools = [
    {
      id: 1,
      name: 'System Settings',
      description: 'Configure platform settings and preferences',
      icon: Cog6ToothIcon,
      category: 'utilities',
    },
    {
      id: 2,
      name: 'Database Backup',
      description: 'Create and manage database backups',
      icon: DocumentTextIcon,
      category: 'backup',
    },
    {
      id: 3,
      name: 'Cache Management',
      description: 'Clear and manage system cache',
      icon: ArrowPathIcon,
      category: 'maintenance',
    },
    {
      id: 4,
      name: 'Security Scanner',
      description: 'Run security checks and vulnerability scans',
      icon: ShieldCheckIcon,
      category: 'utilities',
    },
    {
      id: 5,
      name: 'Performance Monitor',
      description: 'Monitor system performance metrics',
      icon: ChartBarIcon,
      category: 'maintenance',
    },
    {
      id: 6,
      name: 'User Cleanup',
      description: 'Manage inactive and duplicate user accounts',
      icon: UserGroupIcon,
      category: 'utilities',
    },
    {
      id: 7,
      name: 'Notification Center',
      description: 'Configure system notifications',
      icon: BellIcon,
      category: 'utilities',
    },
    {
      id: 8,
      name: 'Email Templates',
      description: 'Manage system email templates',
      icon: EnvelopeIcon,
      category: 'utilities',
    },
  ];

  const filteredTools = tools.filter((tool) => tool.category === activeTab);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Tools & Utilities</h1>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium
                ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }
              `}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTools.map((tool) => (
          <div
            key={tool.id}
            className="relative rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <tool.icon className="h-8 w-8 text-indigo-600" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">{tool.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{tool.description}</p>
              </div>
            </div>
            <div className="mt-4">
              <button
                type="button"
                className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Open Tool
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* System Status */}
      <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-medium text-gray-900">System Status</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">CPU Usage</p>
                <p className="mt-1 text-2xl font-semibold text-gray-900">45%</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-sm font-medium">Normal</span>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Memory Usage</p>
                <p className="mt-1 text-2xl font-semibold text-gray-900">62%</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <span className="text-yellow-600 text-sm font-medium">Warning</span>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Disk Space</p>
                <p className="mt-1 text-2xl font-semibold text-gray-900">78%</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-red-600 text-sm font-medium">Critical</span>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Database</p>
                <p className="mt-1 text-2xl font-semibold text-gray-900">2.4GB</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-600 text-sm font-medium">Normal</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tools; 