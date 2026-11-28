import mongoose, { Schema, Model } from "mongoose";

export interface IThreat {
  id: string;
  blindId: string;
  indicatorType: "IP Address" | "Domain" | "URL" | "File Hash";
  threatType:
    | "Phishing"
    | "Malware"
    | "Ransomware"
    | "Command & Control"
    | "Credential Theft"
    | "Suspicious Domain";
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "Corroborated" | "Under Review" | "Insufficient";
  firstSeen: string;
  lastSeen: string;
  corroboration: number;
  campaignId?: string;
}

const ThreatSchema = new Schema<IThreat>(
  {
    id: { type: String, required: true, unique: true, index: true },
    blindId: { type: String, required: true, index: true },
    indicatorType: {
      type: String,
      enum: ["IP Address", "Domain", "URL", "File Hash"],
      required: true,
    },
    threatType: {
      type: String,
      enum: [
        "Phishing",
        "Malware",
        "Ransomware",
        "Command & Control",
        "Credential Theft",
        "Suspicious Domain",
      ],
      required: true,
      index: true,
    },
    severity: {
      type: String,
      enum: ["Critical", "High", "Medium", "Low"],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["Corroborated", "Under Review", "Insufficient"],
      default: "Under Review",
      index: true,
    },
    firstSeen: { type: String, required: true },
    lastSeen: { type: String, required: true },
    corroboration: { type: Number, default: 1 },
    campaignId: { type: String, index: true },
  },
  { timestamps: true }
);

export const ThreatModel: Model<IThreat> =
  mongoose.models.Threat || mongoose.model<IThreat>("Threat", ThreatSchema);

