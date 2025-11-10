const mongoose = require("mongoose");

const structure = new mongoose.Schema({
  approver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  reimbursement: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Reimbursement",
  },
  status: {
    type: String,
    enum: ["pending", "rejected", "approved","sent back"],
    required: true,
    default: "pending",
  },
  
});

module.exports = mongoose.model("Approver", structure);
