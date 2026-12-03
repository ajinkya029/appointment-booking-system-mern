import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ["patient", "doctor"], default: "patient" },
    specialty: { type: String, trim: true, default: "" },
    bio: { type: String, trim: true, default: "" },
    consultationFee: { type: Number, min: 0, default: 0 },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);
export default mongoose.model("User", userSchema);
