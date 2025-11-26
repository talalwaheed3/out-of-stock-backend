import { Schema, model } from "mongoose";
import { IUser } from "./user.interface";

const UserSchema: Schema<IUser> = new Schema(
  {
    name: { type: String, trim: true, required: true },
    email: { type: String, trim: true, required: true, unique: true },
    password: { type: String, required: true },
    gender: { type: String, default: "Unknown" },
    role: { type: String, trim: true, default: "client" },
  }
);

UserSchema.virtual("order", {
  ref: "orders",
  localField: "_id",
  foreignField: "user_id",
  justOne: false,
});

const User = model<IUser>("user", UserSchema);
export default User;
