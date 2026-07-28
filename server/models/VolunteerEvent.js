const mongoose = require("mongoose");

const VolunteerEventSchema = new mongoose.Schema(
  {
    organization: {
      type: String,
      required: true,
      trim: true,
    },
    eventName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["construction", "demolition", "renovation", "ReStore", "advocacy", "other"],
      default: "other",
    },
    date: {
      type: Date,
      required: true,
    },
    hoursServed: {
      type: Number,
      required: true,
      min: 0,
    },
    location: {
      type: String,
      trim: true,
    },
    impactMetric: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("VolunteerEvent", VolunteerEventSchema);
