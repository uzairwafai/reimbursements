const mongoose = require("mongoose");

const structure = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Reimbursement name is required"],
    minLength: [3, "Name must be greater than 3 characters"],
    maxLength: [30, "Name must be less than 30 characters"],
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "rejected", "approved"],
    required: true,
    default: "pending"
  },
  requested_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("Reimbursement", structure);
