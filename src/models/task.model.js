import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * INDEXES 
 */

// Compound index: optimize queries by user + status
taskSchema.index({ user: 1, status: 1 });

// Index for sorting/filtering by date
taskSchema.index({ date: -1 });

export default mongoose.model("Task", taskSchema);
