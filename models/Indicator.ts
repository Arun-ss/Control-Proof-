import mongoose, { Schema, Model } from "mongoose";

export interface IIndicator {
  id: string;
  blindId: string;
  indicatorType: "IP Address" | "Domain" | "URL" | "File Hash";
  threatCategory:
    | "Phishing"
    | "Malware"
    | "Ransomware"
    | "Command & Control"
    | "Credential Theft"
    | "Suspicious Domain";
  confidence: number;
  firstSeen: string;
  lastSeen: string;
  status: "Corroborated" | "Under Review" | "Insufficient";
  privacy: "Protected" | "Anonymous" | "Corroborated";
  campaignId?: string;
}

const IndicatorSchema = new Schema<IIndicator>(
  {
    id: { type: String, required: true, unique: true, index: true },
    blindId: { type: String, required: true, index: true },
    indicatorType: {
      type: String,
      enum: ["IP Address", "Domain", "URL", "File Hash"],
      required: true,
    },
    threatCategory: {
      type: String,
      required: true,
      index: true,
    },
    confidence: { type: Number, min: 0, max: 100, default: 80 },
    firstSeen: { type: String, required: true },
    lastSeen: { type: String, required: true },
    status: {
      type: String,
      enum: ["Corroborated", "Under Review", "Insufficient"],
      default: "Under Review",
    },
    privacy: {
      type: String,
      enum: ["Protected", "Anonymous", "Corroborated"],
      default: "Protected",
    },
    campaignId: { type: String, index: true },
  },
  { timestamps: true }
);

export const IndicatorModel: Model<IIndicator> =
  mongoose.models.Indicator || mongoose.model<IIndicator>("Indicator", IndicatorSchema);

