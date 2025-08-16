import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Chrome, Siren as Firefox, Eye, Trash2, Download, Clock, Users, Key, AlertCircle } from 'lucide-react';

interface SuspiciousExtension {
  id: string;
  name: string;
  reason: string;
  severity: 'low' | 'medium' | 'high';
  action: 'monitor' | 'disable' | 'remove';
  removed: boolean;
}

interface AuditStep {
  id: string;
  title: string;
  completed: boolean;
  browser?: string;
}

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedBrowser, setSelectedBrowser] = useState('chrome');
  const [auditSteps, setAuditSteps] = useState<AuditStep[]>([
    { id: 'access', title: 'Access extension manager', completed: false },
    { id: 'inventory', title: 'Create extension inventory', completed: false },
    { id: 'review', title: 'Review permissions for each extension', completed: false },
    { id: 'research', title: 'Research unfamiliar extensions', completed: false },
    { id: 'identify', title: 'Identify suspicious extensions', completed: false },
    { id: 'remove', title: 'Remove/disable suspicious extensions', completed: false },
    { id: 'restart', title: 'Restart browser and test performance', completed: false },
    { id: 'document', title: 'Document findings and actions taken', completed: false },
  ]);

  const [suspiciousExtensions, setSuspiciousExtensions] = useState<SuspiciousExtension[]>([]);
  const [newExtension, setNewExtension] = useState({ name: '', reason: '', severity: 'medium' as const, action: 'remove' as const });

  const toggleStep = (stepId: string) => {
    setAuditSteps(steps => 
      steps.map(step => 
        step.id === stepId ? { ...step, completed: !step.completed } : step
      )
    );
  };

  const addSuspiciousExtension = () => {
    if (newExtension.name && newExtension.reason) {
      const extension: SuspiciousExtension = {
        id: Date.now().toString(),
        ...newExtension,
        removed: false,
      };
      setSuspiciousExtensions([...suspiciousExtensions, extension]);
      setNewExtension({ name: '', reason: '', severity: 'medium', action: 'remove' });
    }
  };

  const toggleExtensionRemoved = (id: string) => {
    setSuspiciousExtensions(extensions =>
      extensions.map(ext => 
        ext.id === id ? { ...ext, removed: !ext.removed } : ext
      )
    );
  };

  const removeExtension = (id: string) => {
    setSuspiciousExtensions(extensions => extensions.filter(ext => ext.id !== id));
  };

  const completedSteps = auditSteps.filter(step => step.completed).length;
  const progressPercentage = (completedSteps / auditSteps.length) * 100;

  const redFlags = [
    { icon: <Key className="w-5 h-5" />, title: 'Excessive Permissions', description: 'Requests access to all websites, read browsing history, or modify data' },
    { icon: <Users className="w-5 h-5" />, title: 'Poor Reviews', description: 'Low ratings, complaints about privacy, or suspicious developer responses' },
    { icon: <Download className="w-5 h-5" />, title: 'Low Install Count', description: 'Very few users despite being available for a long time' },
    { icon: <Clock className="w-5 h-5" />, title: 'No Recent Updates', description: 'Not updated for months or years, especially for security patches' },
    { icon: <Eye className="w-5 h-5" />, title: 'Unknown Developer', description: 'Developer has no other extensions or web presence' },
    { icon: <AlertTriangle className="w-5 h-5" />, title: 'Suspicious Behavior', description: 'Ads, redirects, or unexpected changes to browser behavior' },
  ];

  const browserGuides = {
    chrome: {
      name: 'Google Chrome',
      icon: <Chrome className="w-5 h-5" />,
      steps: [
        'Click the three dots menu (⋮) in the top-right corner',
        'Go to "More tools" → "Extensions"',
        'Or type chrome://extensions/ in the address bar',
        'Review each installed extension',
        'Click "Details" on each extension to check permissions',
        'Use the toggle to disable or click "Remove" to uninstall'
      ]
    },
    firefox: {
      name: 'Mozilla Firefox',
      icon: <Firefox className="w-5 h-5" />,
      steps: [
        'Click the hamburger menu (☰) in the top-right corner',
        'Select "Add-ons and themes"',
        'Or type about:addons in the address bar',
        'Go to the "Extensions" tab',
        'Click on each extension to view details and permissions',
        'Use "Disable" or "Remove" buttons as needed'
      ]
    },
    safari: {
      name: 'Safari',
      icon: <Shield className="w-5 h-5" />,
      steps: [
        'Go to Safari menu → "Preferences" (or Safari → Settings on newer versions)',
        'Click the "Extensions" tab',
        'Review each installed extension',
        'Uncheck to disable or click "Uninstall" to remove',
        'Check App Store for extension details and reviews'
      ]
    },
    edge: {
      name: 'Microsoft Edge',
      icon: <Shield className="w-5 h-5" />,
      steps: [
        'Click the three dots menu (⋯) in the top-right corner',
        'Go to "Extensions"',
        'Or type edge://extensions/ in the address bar',
        'Review each installed extension',
        'Click "Details" to check permissions',
        'Use toggle to disable or "Remove" to uninstall'
      ]
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-700 bg-red-50 border-red-200';
      case 'medium': return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'low': return 'text-blue-700 bg-blue-50 border-blue-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Browser Extension Security Audit</h1>
                <p className="text-sm text-gray-600">Identify and remove suspicious browser extensions</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <span className="font-medium">{completedSteps}/{auditSteps.length}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: <Shield className="w-4 h-4" /> },
            { id: 'guide', label: 'Browser Guide', icon: <Chrome className="w-4 h-4" /> },
            { id: 'audit', label: 'Audit Checklist', icon: <CheckCircle className="w-4 h-4" /> },
            { id: 'findings', label: 'Findings', icon: <AlertTriangle className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium text-sm transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Why Browser Extension Security Matters</h2>
                <div className="prose text-gray-600 space-y-4">
                  <p>Browser extensions can access your personal data, modify websites, track your browsing habits, and even steal sensitive information. Malicious extensions often disguise themselves as legitimate tools.</p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      <div>
                        <h3 className="font-medium text-red-800">Common Risks</h3>
                        <ul className="text-sm text-red-700 mt-2 space-y-1">
                          <li>• Data theft and privacy breaches</li>
                          <li>• Injection of malicious ads and redirects</li>
                          <li>• Cryptocurrency mining using your device</li>
                          <li>• Keylogging and credential theft</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Red Flags to Watch For</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {redFlags.map((flag, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="text-amber-600">{flag.icon}</div>
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm">{flag.title}</h3>
                        <p className="text-xs text-gray-600 mt-1">{flag.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Audit Progress</span>
                    <span className="font-semibold text-blue-600">{completedSteps}/{auditSteps.length}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Suspicious Found</span>
                    <span className="font-semibold text-amber-600">{suspiciousExtensions.length}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-600">Removed</span>
                    <span className="font-semibold text-green-600">{suspiciousExtensions.filter(ext => ext.removed).length}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
                <h2 className="text-lg font-semibold mb-2">Best Practices</h2>
                <ul className="text-sm space-y-2 opacity-90">
                  <li>• Only install extensions you truly need</li>
                  <li>• Read permissions carefully before installing</li>
                  <li>• Regular audit your installed extensions</li>
                  <li>• Keep extensions updated</li>
                  <li>• Remove unused extensions immediately</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Browser Guide Tab */}
        {activeTab === 'guide' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Your Browser</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {Object.entries(browserGuides).map(([key, browser]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedBrowser(key)}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                      selectedBrowser === key
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {browser.icon}
                    <span className="font-medium">{browser.name}</span>
                  </button>
                ))}
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  {browserGuides[selectedBrowser as keyof typeof browserGuides].icon}
                  <span>How to Access Extensions in {browserGuides[selectedBrowser as keyof typeof browserGuides].name}</span>
                </h3>
                <ol className="space-y-3">
                  {browserGuides[selectedBrowser as keyof typeof browserGuides].steps.map((step, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* Audit Checklist Tab */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Extension Security Audit Checklist</h2>
                <div className="text-sm text-gray-500">
                  Progress: {completedSteps}/{auditSteps.length} completed
                </div>
              </div>

              <div className="space-y-4">
                {auditSteps.map((step, index) => (
                  <div key={step.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        step.completed
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {step.completed && <CheckCircle className="w-4 h-4 text-white" />}
                    </button>
                    <div className="flex-grow">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">Step {index + 1}</span>
                      </div>
                      <h3 className={`font-medium ${step.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                        {step.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

              {completedSteps === auditSteps.length && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-green-800">Audit Complete!</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Great job! You've completed all audit steps. Make sure to document your findings in the next tab.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Findings Tab */}
        {activeTab === 'findings' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Document Suspicious Extensions</h2>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Add New Finding</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <input
                    type="text"
                    placeholder="Extension name"
                    value={newExtension.name}
                    onChange={(e) => setNewExtension({ ...newExtension, name: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={newExtension.severity}
                    onChange={(e) => setNewExtension({ ...newExtension, severity: e.target.value as any })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Low Risk</option>
                    <option value="medium">Medium Risk</option>
                    <option value="high">High Risk</option>
                  </select>
                  <select
                    value={newExtension.action}
                    onChange={(e) => setNewExtension({ ...newExtension, action: e.target.value as any })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="monitor">Monitor</option>
                    <option value="disable">Disable</option>
                    <option value="remove">Remove</option>
                  </select>
                  <button
                    onClick={addSuspiciousExtension}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Add Finding
                  </button>
                </div>
                <textarea
                  placeholder="Reason for suspicion (permissions, reviews, behavior, etc.)"
                  value={newExtension.reason}
                  onChange={(e) => setNewExtension({ ...newExtension, reason: e.target.value })}
                  className="w-full mt-3 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={2}
                />
              </div>

              <div className="space-y-4">
                {suspiciousExtensions.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Shield className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No suspicious extensions documented yet.</p>
                    <p className="text-sm">Add findings as you discover them during your audit.</p>
                  </div>
                ) : (
                  suspiciousExtensions.map((extension) => (
                    <div key={extension.id} className={`border-l-4 p-4 rounded-r-lg ${getSeverityColor(extension.severity)}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-grow">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className={`font-semibold ${extension.removed ? 'line-through' : ''}`}>
                              {extension.name}
                            </h3>
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${getSeverityColor(extension.severity)}`}>
                              {extension.severity.toUpperCase()} RISK
                            </span>
                            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                              {extension.action.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-sm mb-3">{extension.reason}</p>
                          <div className="flex items-center space-x-3">
                            <label className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={extension.removed}
                                onChange={() => toggleExtensionRemoved(extension.id)}
                                className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                              />
                              <span className="text-sm">
                                {extension.action === 'remove' ? 'Removed' : extension.action === 'disable' ? 'Disabled' : 'Monitoring'}
                              </span>
                            </label>
                          </div>
                        </div>
                        <button
                          onClick={() => removeExtension(extension.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {suspiciousExtensions.length > 0 && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-medium text-blue-900 mb-2">Summary Report</h3>
                  <div className="text-sm text-blue-800 space-y-1">
                    <p>• Total suspicious extensions found: {suspiciousExtensions.length}</p>
                    <p>• High risk: {suspiciousExtensions.filter(ext => ext.severity === 'high').length}</p>
                    <p>• Medium risk: {suspiciousExtensions.filter(ext => ext.severity === 'medium').length}</p>
                    <p>• Low risk: {suspiciousExtensions.filter(ext => ext.severity === 'low').length}</p>
                    <p>• Actions completed: {suspiciousExtensions.filter(ext => ext.removed).length}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;