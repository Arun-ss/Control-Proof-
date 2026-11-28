import mongoose, { Schema, Model } from "mongoose";

export interface IOrganization {
  id: string;
  name: string;
  sector: string;
  location: string;
  status: "Active" | "Pending" | "Suspended";
  joined: string;
  contributions: number;
}

const OrganizationSchema = new Schema<IOrganization>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    sector: { type: String, required: true, index: true },
    location: { type: String, required: true },
    status: {
      type: String,
      enum: ["Active", "Pending", "Suspended"],
      default: "Pending",
      index: true,
    },
    joined: { type: String, required: true },
    contributions: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const OrganizationModel: Model<IOrganization> =
  mongoose.models.Organization || mongoose.model<IOrganization>("Organization", OrganizationSchema);

