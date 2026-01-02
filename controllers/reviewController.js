const Review = require("../models/Review");
const cloudinary = require("../config/cloudinary");

// Submit review
exports.createReview = async (req, res) => {
  let imageUrls = [];

if (req.files && req.files.length > 0) {
  for (let file of req.files) {
    const upload = await cloudinary.uploader.upload(file.path);
    imageUrls.push(upload.secure_url);
  }
}


  const review = await Review.create({
    productHandle: req.body.productHandle,
    name: req.body.name,
    rating: req.body.rating,
    comment: req.body.comment,
    image: imageUrls
  });

  res.json({ message: "Review submitted for approval" });
};

// Get approved reviews by product
exports.getApprovedReviewsByProduct = async (req, res) => {
  const reviews = await Review.find({
    productHandle: req.params.handle,
    status: "approved"
  }).sort({ createAt: -1});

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
