const mongoose = require("mongoose");

const diarySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    mood: {
      type: String,
      enum: ["좋음", "보통", "흐림", "피곤"],
      default: "좋음",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.models.Diary || mongoose.model("Diary", diarySchema);