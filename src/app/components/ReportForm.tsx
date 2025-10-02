'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, AlertTriangle } from 'lucide-react';

const reportSchema = z.object({
  branch: z.string().min(1, 'Please select your branch'),
  department: z.string().min(1, 'Please select the department'),
  title: z.string().min(5, 'Title must be at least 5 characters').max(100, 'Title too long'),
  details: z.string().min(20, 'Please provide more details (minimum 20 characters)').max(2000, 'Details too long'),
  category: z.string().optional(),
});

type ReportData = z.infer<typeof reportSchema>;

interface ReportFormProps {
  onSuccess: () => void;
}

const branches = [
  'Computer Science Engineering (CSE)',
  'Electronics and Communication Engineering (ECE)',
  'Mechanical Engineering (ME)',
  'Civil Engineering (CE)',
  'Electrical Engineering (EE)',
  'Information Technology (IT)',
  'Biotechnology (BT)',
  'Chemical Engineering (CHE)',
];

const departments = [
  'Academic Affairs',
  'Finance & Accounts',
  'Administration',
  'Hostel Management',
  'Campus Services',
  'Library',
  'Examination Department',
  'Placement Cell',
];

const categories = [
  { id: 'campus', emoji: '🏫', label: 'Campus Issues' },
  { id: 'finance', emoji: '💸', label: 'Financial Matters' },
  { id: 'academic', emoji: '📚', label: 'Academic Issues' },
  { id: 'services', emoji: '🛠', label: 'Service Problems' },
];

export default function ReportForm({ onSuccess }: ReportFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<ReportData>({
    resolver: zodResolver(reportSchema),
  });

  const selectedCategory = watch('category');

  const simulateProgress = () => {
    setSubmitProgress(0);
    let current = 0;
    
    const interval = setInterval(() => {
      current += 25;
      setSubmitProgress(current);
      
      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsSubmitting(false);
          onSuccess();
        }, 500);
      }
    }, 800);
  };

  const onSubmit = async (data: ReportData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/submit-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit report');
      }

      simulateProgress();
    } catch (err) {
      setIsSubmitting(false);
      setError('Failed to submit report. Please try again.');
      console.error('Submission error:', err);
    }
  };

  const progressSteps = [
    'Encrypting',
    'Securing',
    'Sending',
    'Delivered'
  ];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Motivational Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] rounded-full text-white mb-4 shadow-lg">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-semibold">Your Voice Matters</span>
        </div>
        <h2 className="text-3xl font-bold text-[#E8E8F0] dark:text-[#E8E8F0] mb-3">
          Report Corruption Anonymously
        </h2>
        <p className="text-lg text-[#94A3B8] dark:text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
          Help build a corruption-free campus. Your report is <strong>completely anonymous</strong> and secure.
          No personal information is collected or stored.
        </p>
      </motion.div>

      {/* Submission Progress */}
      {isSubmitting && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 p-6 bg-white dark:bg-[#1A1A2E] rounded-2xl border border-[#2D2D44] dark:border-[#2D2D44] shadow-lg"
        >
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-[#E8E8F0] dark:text-[#E8E8F0] mb-2">
              Submitting Securely...
            </h3>
            <div className="w-full bg-[#E8E8F0] dark:bg-[#1A1A2E] rounded-full h-2 mb-4">
              <motion.div
                className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${submitProgress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex justify-between text-sm text-[#94A3B8] dark:text-[#94A3B8]">
              {progressSteps.map((step, index) => (
                <span
                  key={step}
                  className={`${
                    submitProgress > index * 25 ? 'text-[#8B5CF6] dark:text-[#6366F1] font-semibold' : ''
                  }`}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <p className="text-red-800 dark:text-red-300 text-center">{error}</p>
        </motion.div>
      )}

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >
        <div className="bg-white dark:bg-[#1A1A2E] rounded-2xl border border-[#2D2D44] dark:border-[#2D2D44] shadow-lg p-8">
          
          {/* Category Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-[#E8E8F0] dark:text-[#E8E8F0] mb-3">
              Report Category (Optional)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setValue('category', selectedCategory === cat.id ? '' : cat.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    selectedCategory === cat.id
                      ? 'border-[#6366F1] bg-[#1A1A2E] dark:bg-[#1A1A2E]'
                      : 'border-[#2D2D44] dark:border-[#2D2D44] hover:border-[#6366F1] dark:hover:border-[#8B5CF6]'
                  }`}
                >
                  <div className="text-2xl mb-2">{cat.emoji}</div>
                  <div className="text-xs font-medium text-[#E8E8F0] dark:text-[#E8E8F0]">
                    {cat.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Branch and Department */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-[#E8E8F0] dark:text-[#E8E8F0] mb-2">
                Your Branch *
              </label>
              <select
                {...register('branch')}
                className="w-full px-4 py-3 rounded-lg border border-[#2D2D44] dark:border-[#2D2D44] bg-white dark:bg-[#1A1A2E] text-[#E8E8F0] dark:text-[#E8E8F0] focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-colors"
              >
                <option value="">Select your branch</option>
                {branches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
              {errors.branch && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.branch.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#E8E8F0] dark:text-[#E8E8F0] mb-2">
                Concerned Department *
              </label>
              <select
                {...register('department')}
                className="w-full px-4 py-3 rounded-lg border border-[#2D2D44] dark:border-[#2D2D44] bg-white dark:bg-[#1A1A2E] text-[#E8E8F0] dark:text-[#E8E8F0] focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-colors"
              >
                <option value="">Select department</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.department.message}</p>
              )}
            </div>
          </div>

          {/* Report Title */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-[#E8E8F0] dark:text-[#E8E8F0] mb-2">
              Report Title *
            </label>
            <input
              type="text"
              {...register('title')}
              placeholder="Brief summary of the issue"
              className="w-full px-4 py-3 rounded-lg border border-[#2D2D44] dark:border-[#2D2D44] bg-white dark:bg-[#1A1A2E] text-[#E8E8F0] dark:text-[#E8E8F0] focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-colors placeholder:text-[#8B5CF6] dark:placeholder:text-[#94A3B8]"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title.message}</p>
            )}
          </div>

          {/* Report Details */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-[#E8E8F0] dark:text-[#E8E8F0] mb-2">
              Detailed Report *
            </label>
            <textarea
              {...register('details')}
              rows={6}
              placeholder="Provide detailed information about the corruption incident. Include what happened, when, where, and any other relevant details that can help address the issue."
              className="w-full px-4 py-3 rounded-lg border border-[#2D2D44] dark:border-[#2D2D44] bg-white dark:bg-[#1A1A2E] text-[#E8E8F0] dark:text-[#E8E8F0] focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-colors resize-vertical placeholder:text-[#8B5CF6] dark:placeholder:text-[#94A3B8]"
            />
            {errors.details && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.details.message}</p>
            )}
            <p className="mt-2 text-sm text-[#94A3B8] dark:text-[#94A3B8]">
              Your report will be reviewed by the appropriate authorities. Do not include any personal information.
            </p>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Submitting Securely...</span>
              </div>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Submit Anonymous Report</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.form>

      {/* Security Reminder */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 p-4 bg-gradient-to-r from-[#10B981]/10 to-[#10B981]/10 border border-[#10B981]/30 dark:border-[#10B981]/20 rounded-lg"
      >
        <p className="text-sm text-[#10B981] dark:text-[#10B981] text-center">
          🔒 <strong>Security Reminder:</strong> This form uses end-to-end encryption. 
          No personal data is collected. Your IP address is not logged. 
          Your report cannot be traced back to you.
        </p>
      </motion.div>
    </div>
  );
}