import mongoose from "mongoose";
const AlertSchema = new mongoose.Schema({
  accountId: { type: String, required: true },
  transactionId: { type: String, required: true, unique: true },
  transaction: { type: Object, required: true },
  riskScore: { type: Number, required: true },
  reasonCodes: { type: [String], default: [] },
  topFeatures: { type: Object, default: {} },
  createdAt: { type: Date, default: Date.now },
  reviewed: { type: Boolean, default: false },
  analystAction: {
    action: String,
    comment: String,
    by: String,
    at: Date
  }
});
export default mongoose.model("Alert", AlertSchema);
