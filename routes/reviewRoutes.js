const express = require("express");
const router = express.Router();
const multer = require("multer");

const upload = multer({ dest: "uploads/" });

const {
  createReview,
  getApprovedReviewsByProduct,
  getPendingReviews,
  approveReview
} = require("../controllers/reviewController");

const adminAuth = require("../middlewares/adminAuth");

// ================= PUBLIC =================
router.post("/", upload.array("image", 4), createReview);

router.get("/product/:handle", getApprovedReviewsByProduct);

// ================= ADMIN =================
router.get("/admin/pending", adminAuth, getPendingReviews);

router.put("/admin/:id/approve", adminAuth, approveReview);

module.exports = router;
