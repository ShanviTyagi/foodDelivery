require("dotenv").config();
const mongoose = require("mongoose");

const mongoURI = process.env.MONGO_URI;
const foodItemsCollection = process.env.FOOD_ITEMS_COLLECTION || "food_items";
const universalImage =
  process.env.UNIVERSAL_ITEM_IMAGE_URL ||
  "https://images.unsplash.com/photo-1571091718767-18b5b1457add?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVnZ2llJTIwYnVyZ2VyfGVufDB8fDB8fHww";

async function updateImages() {
  if (!mongoURI) {
    console.error("MONGO_URI is not set in .env file");
    process.exit(1);
  }

  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoURI);
    const foodCollection = mongoose.connection.db.collection(foodItemsCollection);

    console.log(`Setting image for all food items to: ${universalImage}`);
    const result = await foodCollection.updateMany({}, { $set: { image: universalImage } });

    console.log(
      `Updated ${result.modifiedCount || 0} items and matched ${result.matchedCount} records.`
    );

    await mongoose.connection.close();
    console.log("Database connection closed");
    process.exit(0);
  } catch (err) {
    console.error("Error updating images:", err.message);
    process.exit(1);
  }
}

updateImages();
