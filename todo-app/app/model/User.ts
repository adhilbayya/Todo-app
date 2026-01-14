import { Schema, models, model } from "mongoose";

export interface UserDocument {
  email: string;
  password: string;
}

const UserSchema = new Schema<UserDocument>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const User = models.User || model<UserDocument>("User", UserSchema);
