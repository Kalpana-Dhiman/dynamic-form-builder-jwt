const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema({
  formId: String,
  userId: String,
  answers: Object,
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Submission", SubmissionSchema);
