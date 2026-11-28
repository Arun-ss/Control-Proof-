import mongoose, { Schema, Model } from "mongoose";

export interface IUser {
  username: string;
  passwordHash: string;
  name: string;
  role: string;
  lastLogin?: string;
}

const UserSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, default: "Senior Threat Analyst" },
    lastLogin: { type: String },
  },
  { timestamps: true }
);

export const UserModel: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

