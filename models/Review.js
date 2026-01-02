const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  productHandle: { type: String, required: true }, // Shopify product handle
  productTitle: String,
  name: String,
  rating: Number,
  comment: String,
  image: [String],
  status: {
    type: String,
    enum: ["pending", "approved"],
    default: "pending"
  },
}, { timestamps: true });

module.exports = mongoose.model("Review", reviewSchema);
