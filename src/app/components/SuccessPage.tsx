'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Shield, ArrowLeft, Users, Target, Zap } from 'lucide-react';

interface SuccessPageProps {
  onBack: () => void;
}

export default function SuccessPage({ onBack }: SuccessPageProps) {
  const achievements = [
    {
      icon: Shield,
      title: 'Fully Anonymous',
      description: 'Your identity is completely protected'
    },
    {
      icon: Zap,
      title: 'Instant Delivery',
      description: 'Report delivered securely to authorities'
    },
    {
      icon: Target,
      title: 'Actionable',
      description: 'Your report will be reviewed and acted upon'
    },
    {
      icon: Users,
      title: 'Community Impact',
      description: 'Contributing to a corruption-free campus'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto text-center">
      {/* Success Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.1 
        }}
        className="mb-8"
      >
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-r from-[#10B981] to-[#10B981] rounded-full animate-ping opacity-25"></div>
          <div className="relative bg-gradient-to-r from-[#10B981] to-[#10B981] p-6 rounded-full shadow-2xl">
            <CheckCircle className="w-16 h-16 text-white" />
          </div>
        </div>
      </motion.div>

      {/* Success Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-[#E8E8F0] dark:text-[#E8E8F0] mb-4">
          Report Submitted Successfully!
        </h1>
        <p className="text-xl text-[#94A3B8] dark:text-[#94A3B8] mb-6">
          Thank you for helping build a corruption-free campus
        </p>
      </motion.div>

      {/* Assurance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-white to-[#1A1A2E] dark:from-[#1A1A2E] dark:to-[#1A1A2E] rounded-2xl border border-[#2D2D44] dark:border-[#2D2D44] shadow-lg p-8 mb-8"
      >
        <div className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] p-4 rounded-xl inline-block mb-6 shadow-lg">
          <Shield className="w-8 h-8 text-white" />
        </div>
        
        <h2 className="text-2xl font-bold text-[#E8E8F0] dark:text-[#E8E8F0] mb-4">
          Your Anonymity is Guaranteed
        </h2>
        
        <div className="space-y-3 text-left">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-[#10B981] rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-[#E8E8F0] dark:text-[#E8E8F0]">
              <strong>No tracking:</strong> Your IP address, device information, and browser fingerprint were not collected
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-[#10B981] rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-[#E8E8F0] dark:text-[#E8E8F0]">
              <strong>End-to-end encryption:</strong> Your report was encrypted before transmission
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-[#10B981] rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-[#E8E8F0] dark:text-[#E8E8F0]">
              <strong>Secure storage:</strong> Only the report content is stored, no identifying metadata
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-[#10B981] rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-[#E8E8F0] dark:text-[#E8E8F0]">
              <strong>Professional review:</strong> Your report will be reviewed by authorized personnel
            </p>
          </div>
        </div>
      </motion.div>

      {/* Achievement Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid md:grid-cols-2 gap-4 mb-8"
      >
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            className="bg-white dark:bg-[#1A1A2E] rounded-xl border border-[#2D2D44] dark:border-[#2D2D44] p-6 text-center shadow-md"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-[#1A1A2E] to-[#E8E8F0] dark:from-[#1A1A2E] dark:to-[#2D2D44] rounded-lg mb-4">
              <achievement.icon className="w-6 h-6 text-[#6366F1]" />
            </div>
            <h3 className="font-semibold text-[#E8E8F0] dark:text-[#E8E8F0] mb-2">
              {achievement.title}
            </h3>
            <p className="text-sm text-[#94A3B8] dark:text-[#94A3B8]">
              {achievement.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-[#2D2D44]/30 to-[#94A3B8]/30 dark:from-[#2D2D44]/10 dark:to-[#94A3B8]/10 border border-[#6366F1]/30 rounded-xl p-6 mb-8"
      >
        <h3 className="text-lg font-semibold text-[#E8E8F0] dark:text-[#E8E8F0] mb-3">
          What happens next?
        </h3>
        <div className="space-y-2 text-[#94A3B8] dark:text-[#94A3B8]">
          <p className="flex items-center space-x-2">
            <span className="w-6 h-6 bg-[#6366F1] text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
            <span>Your report is reviewed by the appropriate department</span>
          </p>
          <p className="flex items-center space-x-2">
            <span className="w-6 h-6 bg-[#6366F1] text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
            <span>Investigation begins based on the severity and evidence</span>
          </p>
          <p className="flex items-center space-x-2">
            <span className="w-6 h-6 bg-[#6366F1] text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
            <span>Appropriate actions are taken to address the issue</span>
          </p>
        </div>
      </motion.div>

      {/* Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="flex justify-center"
      >
        <button
          onClick={onBack}
          className="flex items-center justify-center space-x-2 px-8 py-3 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white border border-[#2D2D44]/50 dark:border-[#2D2D44] rounded-xl hover:shadow-lg transition-all duration-300 shadow-md"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Submit Another Report</span>
        </button>
      </motion.div>

      {/* Encouragement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-8 p-4 bg-gradient-to-r from-[#10B981]/10 to-[#10B981]/10 border border-[#10B981]/30 rounded-lg"
      >
        <p className="text-[#10B981] dark:text-[#10B981] font-medium">
          🌟 Your courage to speak up makes a difference. Together, we&apos;re building a better campus for everyone.
        </p>
      </motion.div>
    </div>
  );
}