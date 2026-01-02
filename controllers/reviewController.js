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

const Review = require("../models/Review");

// ✅ Approved reviews (product page)
exports.getApprovedReviewsByProduct = async (req, res) => {
  try {
    const reviews = await Review.find({
      productHandle: req.params.handle,
      status: "approved"
    }).sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};

// ✅ ADMIN: Pending reviews
exports.getPendingReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      status: "pending"
    }).sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Failed to load pending reviews" });
  }
};

// ✅ Approve review
exports.approveReview = async (req, res) => {
  try {
    await Review.findByIdAndUpdate(req.params.id, {
      status: "approved"
    });

    res.json({ message: "Approved" });
  } catch (err) {
    res.status(500).json({ message: "Approve failed" });
  }
};
