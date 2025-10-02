import mongoose, { Schema, Model } from 'mongoose';

export interface IReport {
  reportId: string;
  branch: string;
  department: string;
  category?: string;
  title: string;
  details: string;
  status: 'Pending' | 'Investigating' | 'Resolved';
  timestamp: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ReportSchema = new Schema<IReport>(
  {
    reportId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    branch: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: '',
    },
    title: {
      type: String,
      required: true,
      maxlength: 200,
    },
    details: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ['Pending', 'Investigating', 'Resolved'],
      default: 'Pending',
    },
    timestamp: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes for better query performance
ReportSchema.index({ createdAt: -1 });
ReportSchema.index({ status: 1 });
ReportSchema.index({ department: 1 });

const Report: Model<IReport> = mongoose.models.Report || mongoose.model<IReport>('Report', ReportSchema);

export default Report;
