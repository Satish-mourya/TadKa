const express = require("express");
const router = express.Router();
const { register, login, adminLogin, getMe, addAddress, deleteAddress } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);
router.post("/admin-login", adminLogin);
router.get("/me", protect, getMe);
router.post("/address", protect, addAddress);
router.delete("/address/:addressId", protect, deleteAddress);

module.exports = router;
