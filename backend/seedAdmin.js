require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding");

    const adminEmail = "admin@fooddelivery.com";
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log("Admin user already exists:", adminEmail);
    } else {
      const admin = await User.create({
        name: "Admin",
        email: adminEmail,
        password: "admin123", // change after first login
        role: "admin",
      });
      console.log("Admin user created successfully!");
      console.log("Email:", admin.email);
      console.log("Password: admin123");
      console.log("IMPORTANT: Change this password after logging in.");
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedAdmin();
