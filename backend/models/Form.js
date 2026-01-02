const mongoose = require("mongoose");

const FormSchema = new mongoose.Schema({
  title: String,
  fields: [
    {
      label: String,
      type: String,
      required: Boolean,
      options: [String] // only for dropdown
    }
  ]
});

module.exports = mongoose.model("Form", FormSchema);
