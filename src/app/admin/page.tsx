'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, LogOut, Filter, Search, Eye, Calendar, AlertTriangle, CheckCircle, Clock, Trash2, Home, ArrowLeft } from 'lucide-react';
import Cookies from 'js-cookie';
import Link from 'next/link';

interface Report {
  _id: string;
  reportId: string;
  branch: string;
  department: string;
  category?: string;
  title: string;
  details: string;
  status: 'Pending' | 'Investigating' | 'Resolved';
  timestamp: string;
  createdAt: string;
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passkey, setPasskey] = useState('');
  const [error, setError] = useState('');
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Check if already authenticated
    const token = Cookies.get('admin_token');
    if (token) {
      setIsAuthenticated(true);
      fetchReports();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passkey }),
      });

      if (response.ok) {
        setIsAuthenticated(true);
        fetchReports();
      } else {
        setError('Invalid passkey');
      }
    } catch {
      setError('Authentication failed');
    }
  };

  const handleLogout = () => {
    Cookies.remove('admin_token');
    setIsAuthenticated(false);
    setReports([]);
  };

  const fetchReports = async () => {
    setLoading(true);
    try {
      let url = '/api/admin/reports?';
      if (statusFilter) url += `status=${statusFilter}&`;
      if (departmentFilter) url += `department=${departmentFilter}`;

      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setReports(data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch reports:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateReportStatus = async (reportId: string, status: string) => {
    try {
      const response = await fetch('/api/admin/reports', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reportId, status }),
      });

      if (response.ok) {
        fetchReports();
        setSelectedReport(null);
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const deleteReport = async (reportId: string) => {
    if (!confirm('Are you sure you want to delete this report? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/reports?reportId=${reportId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchReports();
        setSelectedReport(null);
      } else {
        alert('Failed to delete report');
      }
    } catch (err) {
      console.error('Failed to delete report:', err);
      alert('Failed to delete report');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchReports();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, departmentFilter, isAuthenticated]);

  const filteredReports = reports.filter(report =>
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.reportId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border-amber-300';
      case 'Investigating':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-300';
      case 'Resolved':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 border-gray-300';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FAF7F0] via-[#FFF8E8] to-[#F5EDE0] dark:from-[#1A1510] dark:via-[#2A2218] dark:to-[#332820] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="bg-white dark:bg-[#2A2218] rounded-2xl border border-[#2D2D44] dark:border-[#4A3828] shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-full mb-4 shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-[#E8E8F0] dark:text-[#F5EDE0] mb-2">
                Admin Panel
              </h1>
              <p className="text-[#94A3B8] dark:text-[#D4C5AA]">
                Enter passkey to access reports
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#E8E8F0] dark:text-[#F5EDE0] mb-2">
                  Passkey
                </label>
                <input
                  type="password"
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  placeholder="Enter admin passkey"
                  className="w-full px-4 py-3 rounded-lg border border-[#2D2D44] dark:border-[#4A3828] bg-white dark:bg-[#332820] text-[#E8E8F0] dark:text-[#F5EDE0] focus:ring-2 focus:ring-[#D4A574] focus:border-[#D4A574] transition-colors"
                  required
                />
              </div>

              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-800 dark:text-red-300 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Access Admin Panel
              </button>
            </form>

            <div className="mt-6 p-3 bg-[#1A1A2E] dark:bg-[#332820] border border-[#2D2D44] dark:border-[#4A3828] rounded-lg">
              <p className="text-xs text-[#94A3B8] dark:text-[#D4C5AA] text-center">
                🔒 This area is restricted to authorized personnel only
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF7F0] via-[#FFF8E8] to-[#F5EDE0] dark:from-[#1A1510] dark:via-[#2A2218] dark:to-[#332820]">
      {/* Header */}
      <header className="bg-white/80 dark:bg-[#2A2218]/80 backdrop-blur-sm border-b border-[#2D2D44] dark:border-[#4A3828] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-xl shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#E8E8F0] dark:text-[#F5EDE0]">
                  FORTIS Admin Panel
                </h1>
                <p className="text-sm text-[#94A3B8] dark:text-[#D4C5AA]">
                  Manage Anonymous Reports
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Link
                href="/"
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Portal</span>
              </Link>
              
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-[#2A2218] rounded-xl border border-[#2D2D44] dark:border-[#4A3828] p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#94A3B8] dark:text-[#D4C5AA] mb-1">Total Reports</p>
                <p className="text-2xl font-bold text-[#E8E8F0] dark:text-[#F5EDE0]">{reports.length}</p>
              </div>
              <div className="p-3 bg-[#1A1A2E] dark:bg-[#332820] rounded-lg">
                <AlertTriangle className="w-6 h-6 text-[#D4A574]" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#2A2218] rounded-xl border border-[#2D2D44] dark:border-[#4A3828] p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#94A3B8] dark:text-[#D4C5AA] mb-1">Pending</p>
                <p className="text-2xl font-bold text-amber-600">{reports.filter(r => r.status === 'Pending').length}</p>
              </div>
              <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                <Clock className="w-6 h-6 text-amber-500" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#2A2218] rounded-xl border border-[#2D2D44] dark:border-[#4A3828] p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#94A3B8] dark:text-[#D4C5AA] mb-1">Investigating</p>
                <p className="text-2xl font-bold text-blue-600">{reports.filter(r => r.status === 'Investigating').length}</p>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Search className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#2A2218] rounded-xl border border-[#2D2D44] dark:border-[#4A3828] p-6 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#94A3B8] dark:text-[#D4C5AA] mb-1">Resolved</p>
                <p className="text-2xl font-bold text-green-600">{reports.filter(r => r.status === 'Resolved').length}</p>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-[#2A2218] rounded-xl border border-[#2D2D44] dark:border-[#4A3828] p-6 mb-6 shadow-md">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-[#D4A574]" />
            <h2 className="font-semibold text-[#E8E8F0] dark:text-[#F5EDE0]">Filters</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#C9A96E]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reports..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#2D2D44] dark:border-[#4A3828] bg-white dark:bg-[#332820] text-[#E8E8F0] dark:text-[#F5EDE0] focus:ring-2 focus:ring-[#D4A574]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-[#2D2D44] dark:border-[#4A3828] bg-white dark:bg-[#332820] text-[#E8E8F0] dark:text-[#F5EDE0] focus:ring-2 focus:ring-[#D4A574]"
              >
                <option value="">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Investigating">Investigating</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                Department
              </label>
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-[#2D2D44] dark:border-[#4A3828] bg-white dark:bg-[#332820] text-[#E8E8F0] dark:text-[#F5EDE0] focus:ring-2 focus:ring-[#D4A574]"
              >
                <option value="">All Departments</option>
                <option value="Academic Affairs">Academic Affairs</option>
                <option value="Finance & Accounts">Finance & Accounts</option>
                <option value="Administration">Administration</option>
                <option value="Hostel Management">Hostel Management</option>
                <option value="Campus Services">Campus Services</option>
                <option value="Library">Library</option>
                <option value="Examination Department">Examination Department</option>
                <option value="Placement Cell">Placement Cell</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="bg-white dark:bg-[#2A2218] rounded-xl border border-[#2D2D44] dark:border-[#4A3828] shadow-md overflow-hidden">
          <div className="p-6 border-b border-[#2D2D44] dark:border-[#4A3828]">
            <h2 className="font-semibold text-[#E8E8F0] dark:text-[#F5EDE0]">
              Reports ({filteredReports.length})
            </h2>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-block w-8 h-8 border-4 border-[#D4A574] border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-[#94A3B8] dark:text-[#D4C5AA]">Loading reports...</p>
            </div>
          ) : filteredReports.length === 0 ? (
            <div className="p-12 text-center">
              <AlertTriangle className="w-12 h-12 text-[#C9A96E] mx-auto mb-4" />
              <p className="text-[#94A3B8] dark:text-[#D4C5AA]">No reports found</p>
            </div>
          ) : (
            <div className="divide-y divide-[#E8DCC4] dark:divide-[#4A3828]">
              {filteredReports.map((report) => (
                <div
                  key={report._id}
                  className="p-6 hover:bg-[#1A1A2E] dark:hover:bg-[#332820] transition-colors cursor-pointer"
                  onClick={() => setSelectedReport(report)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-sm font-mono text-[#C9A96E]">{report.reportId}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(report.status)}`}>
                          {report.status}
                        </span>
                      </div>
                      <h3 className="font-semibold text-[#E8E8F0] dark:text-[#F5EDE0] mb-2">
                        {report.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-[#94A3B8] dark:text-[#D4C5AA]">
                        <span>{report.branch}</span>
                        <span>•</span>
                        <span>{report.department}</span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                        </span>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-[#E8DCC4] dark:hover:bg-[#4A3828] rounded-lg transition-colors">
                      <Eye className="w-5 h-5 text-[#D4A574]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Report Detail Modal */}
      <AnimatePresence>
        {selectedReport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedReport(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#2A2218] rounded-2xl border border-[#2D2D44] dark:border-[#4A3828] shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white dark:bg-[#2A2218] border-b border-[#2D2D44] dark:border-[#4A3828] p-6 z-10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-[#E8E8F0] dark:text-[#F5EDE0]">
                    Report Details
                  </h2>
                  <button
                    onClick={() => setSelectedReport(null)}
                    className="p-2 hover:bg-[#F5EDE0] dark:hover:bg-[#332820] rounded-lg transition-colors"
                  >
                    <span className="text-2xl text-[#94A3B8]">×</span>
                  </button>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-mono text-[#C9A96E]">{selectedReport.reportId}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(selectedReport.status)}`}>
                    {selectedReport.status}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                    Title
                  </label>
                  <p className="text-[#E8E8F0] dark:text-[#F5EDE0] font-medium">
                    {selectedReport.title}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                      Branch
                    </label>
                    <p className="text-[#E8E8F0] dark:text-[#F5EDE0]">{selectedReport.branch}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                      Department
                    </label>
                    <p className="text-[#E8E8F0] dark:text-[#F5EDE0]">{selectedReport.department}</p>
                  </div>
                </div>

                {selectedReport.category && (
                  <div>
                    <label className="block text-sm font-semibold text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                      Category
                    </label>
                    <p className="text-[#E8E8F0] dark:text-[#F5EDE0]">{selectedReport.category}</p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                    Details
                  </label>
                  <p className="text-[#E8E8F0] dark:text-[#F5EDE0] whitespace-pre-wrap leading-relaxed bg-[#1A1A2E] dark:bg-[#332820] p-4 rounded-lg border border-[#2D2D44] dark:border-[#4A3828]">
                    {selectedReport.details}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                      Submitted
                    </label>
                    <p className="text-[#E8E8F0] dark:text-[#F5EDE0]">
                      {new Date(selectedReport.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                      Last Updated
                    </label>
                    <p className="text-[#E8E8F0] dark:text-[#F5EDE0]">
                      {new Date(selectedReport.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#94A3B8] dark:text-[#D4C5AA] mb-2">
                    Update Status
                  </label>
                  <div className="flex space-x-3">
                    {['Pending', 'Investigating', 'Resolved'].map((status) => (
                      <button
                        key={status}
                        onClick={() => updateReportStatus(selectedReport.reportId, status)}
                        className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                          selectedReport.status === status
                            ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white shadow-lg'
                            : 'bg-[#F5EDE0] dark:bg-[#332820] text-[#E8E8F0] dark:text-[#F5EDE0] hover:bg-[#E8DCC4] dark:hover:bg-[#4A3828]'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2D2D44] dark:border-[#4A3828]">
                  <button
                    onClick={() => deleteReport(selectedReport.reportId)}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                  >
                    <Trash2 className="w-5 h-5" />
                    <span>Delete Report</span>
                  </button>
                  <p className="text-xs text-center text-[#94A3B8] dark:text-[#D4C5AA] mt-2">
                    ⚠️ This action cannot be undone
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}