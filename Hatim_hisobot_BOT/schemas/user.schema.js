import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  tgId: Number,
  first_name: String,
  username: String,
  language_code: String,
  is_qori: Boolean,
  hatimCount: { type: Number, default: 0 },
  joinedAt: { type: Date, default: Date.now },
});

export const User = mongoose.model("users", UserSchema);
