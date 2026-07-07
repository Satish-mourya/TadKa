const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: [
        "Starters",
        "Main Course",
        "Desserts",
        "Beverages",
        "Pizza",
        "Burgers",
        "Salads",
        "Other",
      ],
      default: "Other",
    },
    image: { type: String, required: true }, // stored filename / path
    isAvailable: { type: Boolean, default: true },
    isVeg: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);
