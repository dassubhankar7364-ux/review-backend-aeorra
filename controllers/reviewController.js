const Review = require("../models/Review");
const cloudinary = require("../config/cloudinary");

// Submit review
exports.createReview = async (req, res) => {
  let imageUrl = "";

  if (req.file) {
    const upload = await cloudinary.uploader.upload(req.file.path);
    imageUrl = upload.secure_url;
  }

  const review = await Review.create({
    productHandle: req.body.productHandle,
    name: req.body.name,
    rating: req.body.rating,
    comment: req.body.comment,
    image: imageUrl
  });

  res.json({ message: "Review submitted for approval" });
};

// Get approved reviews by product
exports.getApprovedReviewsByProduct = async (req, res) => {
  const reviews = await Review.find({
    productHandle: req.params.handle,
    status: "approved"
  });

  res.json(reviews);
};

// Admin: pending reviews
exports.getPendingReviews = async (req, res) => {
  const reviews = await Review.find({ status: "pending" });
  res.json(reviews);
};

// Approve
exports.approveReview = async (req, res) => {
  await Review.findByIdAndUpdate(req.params.id, { status: "approved" });
  res.json({ message: "Approved" });
};
