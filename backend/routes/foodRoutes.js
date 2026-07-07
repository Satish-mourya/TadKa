const express = require("express");
const router = express.Router();
const {
  getAllFood,
  getFoodById,
  getAllFoodAdmin,
  createFood,
  updateFood,
  deleteFood,
} = require("../controllers/foodController");
const { protect, adminOnly } = require("../middleware/auth");
const upload = require("../middleware/upload");

// Public routes
router.get("/", getAllFood);

// Admin routes (must come before "/:id" to avoid "admin" being treated as an id)
router.get("/admin/all", protect, adminOnly, getAllFoodAdmin);
router.post("/", protect, adminOnly, upload.single("image"), createFood);
router.put("/:id", protect, adminOnly, upload.single("image"), updateFood);
router.delete("/:id", protect, adminOnly, deleteFood);

// Public single item route (after admin routes)
router.get("/:id", getFoodById);

module.exports = router;
