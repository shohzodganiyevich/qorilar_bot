import mongoose from "mongoose";

const TokenSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
    unique: true,
  },
  created_by: {
    type: String,
    default: "qori amaki",
  },
  is_active: {
    type: Boolean,
    default: true,
  },
});

export const Token = mongoose.model("tokens", TokenSchema);
