const fs = require("fs");
const path = require("path");
const Food = require("../models/Food");

// GET /api/food  (public - all available food, with optional category filter)
const getAllFood = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};
    if (category && category !== "All") filter.category = category;

    const foods = await Food.find(filter).sort({ createdAt: -1 });
    res.json({ foods });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch food items", error: error.message });
  }
};

// GET /api/food/:id (public)
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food item not found" });
    res.json({ food });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch food item", error: error.message });
  }
};

// GET /api/food/admin/all (admin - includes unavailable items)
const getAllFoodAdmin = async (req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });
    res.json({ foods });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch food items", error: error.message });
  }
};

// POST /api/food (admin only)
const createFood = async (req, res) => {
  try {
    const { name, description, price, category, isVeg, isAvailable } = req.body;

    if (!name || !description || !price || !category) {
      return res.status(400).json({ message: "Name, description, price and category are required" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Food image is required" });
    }

    const food = await Food.create({
      name,
      description,
      price: Number(price),
      category,
      image: req.file.filename,
      isVeg: isVeg === "true" || isVeg === true,
      isAvailable: isAvailable === undefined ? true : isAvailable === "true" || isAvailable === true,
    });

    res.status(201).json({ food });
  } catch (error) {
    res.status(500).json({ message: "Failed to create food item", error: error.message });
  }
};

// PUT /api/food/:id (admin only)
const updateFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food item not found" });

    const { name, description, price, category, isVeg, isAvailable } = req.body;

    if (name !== undefined) food.name = name;
    if (description !== undefined) food.description = description;
    if (price !== undefined) food.price = Number(price);
    if (category !== undefined) food.category = category;
    if (isVeg !== undefined) food.isVeg = isVeg === "true" || isVeg === true;
    if (isAvailable !== undefined) food.isAvailable = isAvailable === "true" || isAvailable === true;

    // If a new image was uploaded, replace old one
    if (req.file) {
      const oldImagePath = path.join(__dirname, "..", "uploads", food.image);
      if (food.image && fs.existsSync(oldImagePath)) {
        fs.unlink(oldImagePath, () => {});
      }
      food.image = req.file.filename;
    }

    await food.save();
    res.json({ food });
  } catch (error) {
    res.status(500).json({ message: "Failed to update food item", error: error.message });
  }
};

// DELETE /api/food/:id (admin only)
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food item not found" });

    const imagePath = path.join(__dirname, "..", "uploads", food.image);
    if (food.image && fs.existsSync(imagePath)) {
      fs.unlink(imagePath, () => {});
    }

    await food.deleteOne();
    res.json({ message: "Food item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete food item", error: error.message });
  }
};

module.exports = {
  getAllFood,
  getFoodById,
  getAllFoodAdmin,
  createFood,
  updateFood,
  deleteFood,
};
