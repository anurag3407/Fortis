'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Eye, EyeOff, CheckCircle, UserCog } from 'lucide-react';
import Link from 'next/link';
import ReportForm from './ReportForm';
import SuccessPage from './SuccessPage';

export default function ReportingPortal() {
  const [currentPage, setCurrentPage] = useState<'form' | 'success'>('form');
  const [isVisible, setIsVisible] = useState(true);

  const toggleVisibility = () => setIsVisible(!isVisible);

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F0F1E] via-[#1A1A2E] to-[#1E1E2E]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366F1' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <nav className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="p-2 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-xl shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
                FORTIS
              </h1>
              <p className="text-sm text-[#94A3B8]">Anonymous Reporting Portal</p>
            </div>
          </motion.div>

          <div className="flex items-center space-x-3">
            <Link href="/admin">
              <button
                className="p-2 rounded-lg bg-[#1A1A2E] backdrop-blur-sm border border-[#2D2D44] hover:bg-[#2D2D44] hover:border-[#6366F1] transition-all duration-300 shadow-md group"
                title="Admin Panel"
              >
                <UserCog className="w-5 h-5 text-[#94A3B8] group-hover:text-[#6366F1]" />
              </button>
            </Link>
            <button
              onClick={toggleVisibility}
              className="p-2 rounded-lg bg-[#1A1A2E] backdrop-blur-sm border border-[#2D2D44] hover:bg-[#2D2D44] hover:border-[#6366F1] transition-all duration-300 shadow-md group"
              title={isVisible ? 'Hide content for privacy' : 'Show content'}
            >
              {isVisible ? <Eye className="w-5 h-5 text-[#94A3B8] group-hover:text-[#6366F1]" /> : <EyeOff className="w-5 h-5 text-[#94A3B8] group-hover:text-[#6366F1]" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Privacy Indicators */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 px-6 pb-4"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center space-x-2 px-4 py-2 bg-[#1A1A2E]/80 rounded-full border border-[#10B981]/30 backdrop-blur-sm">
              <Lock className="w-4 h-4 text-[#10B981]" />
              <span className="text-sm font-medium text-[#10B981]">End-to-End Encrypted</span>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-[#1A1A2E]/80 rounded-full border border-[#6366F1]/30 backdrop-blur-sm">
              <Shield className="w-4 h-4 text-[#6366F1]" />
              <span className="text-sm font-medium text-[#6366F1]">No Identity Tracking</span>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-[#1A1A2E]/80 rounded-full border border-[#8B5CF6]/30 backdrop-blur-sm">
              <CheckCircle className="w-4 h-4 text-[#8B5CF6]" />
              <span className="text-sm font-medium text-[#8B5CF6]">Fully Anonymous</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <main className="relative z-10 px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {isVisible && (
              <motion.div
                key={currentPage}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {currentPage === 'form' && (
                  <ReportForm onSuccess={() => setCurrentPage('success')} />
                )}
                {currentPage === 'success' && (
                  <SuccessPage onBack={() => setCurrentPage('form')} />
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!isVisible && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-96"
            >
              <div className="p-8 bg-[#1A1A2E]/80 backdrop-blur-sm rounded-2xl border border-[#2D2D44] shadow-2xl">
                <EyeOff className="w-16 h-16 text-[#6366F1] mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-[#E8E8F0] mb-2">Content Hidden</h3>
                <p className="text-[#94A3B8] text-center max-w-md">
                  Content is hidden for your privacy. Click the eye icon to show the reporting form.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 border-t border-[#2D2D44] bg-[#0F0F1E]/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="w-5 h-5 text-[#6366F1]" />
            <span className="font-medium text-[#E8E8F0]">Security Notice</span>
          </div>
          <p className="text-sm text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            This portal uses advanced encryption and anonymization techniques. No personal data, IP addresses, 
            or tracking cookies are stored. Your report is transmitted securely and stored anonymously. 
            For maximum privacy, consider using a VPN and private browsing mode.
          </p>
          <div className="mt-4 text-xs text-[#6366F1]/60">
            Powered by secure serverless architecture • End-to-end encrypted • GDPR compliant
          </div>
        </div>
      </footer>
    </div>
  );
}