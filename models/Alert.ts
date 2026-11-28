import mongoose, { Schema, Model } from "mongoose";

export interface IAlert {
  id: string;
  title: string;
  description: string;
  severity: "Critical" | "High" | "Medium" | "Informational";
  status: "Unread" | "Read" | "Resolved";
  timestamp: string;
  campaignId?: string;
}

const AlertSchema = new Schema<IAlert>(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    severity: {
      type: String,
      enum: ["Critical", "High", "Medium", "Informational"],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["Unread", "Read", "Resolved"],
      default: "Unread",
      index: true,
    },
    timestamp: { type: String, required: true },
    campaignId: { type: String, index: true },
  },
  { timestamps: true }
);

export const AlertModel: Model<IAlert> =
  mongoose.models.Alert || mongoose.model<IAlert>("Alert", AlertSchema);

