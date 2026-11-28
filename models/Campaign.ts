import mongoose, { Schema, Model } from "mongoose";

export interface ICampaign {
  id: string;
  threatType:
    | "Phishing"
    | "Malware"
    | "Ransomware"
    | "Command & Control"
    | "Credential Theft"
    | "Suspicious Domain";
  firstObserved: string;
  lastObserved: string;
  corroboration: number;
  indicatorCount: number;
  status: "Active" | "Monitoring" | "Contained" | "Closed";
  sectors: string[];
}

const CampaignSchema = new Schema<ICampaign>(
  {
    id: { type: String, required: true, unique: true, index: true },
    threatType: {
      type: String,
      required: true,
      index: true,
    },
    firstObserved: { type: String, required: true },
    lastObserved: { type: String, required: true },
    corroboration: { type: Number, default: 1 },
    indicatorCount: { type: Number, default: 1 },
    status: {
      type: String,
      enum: ["Active", "Monitoring", "Contained", "Closed"],
      default: "Active",
      index: true,
    },
    sectors: [{ type: String }],
  },
  { timestamps: true }
);

export const CampaignModel: Model<ICampaign> =
  mongoose.models.Campaign || mongoose.model<ICampaign>("Campaign", CampaignSchema);

