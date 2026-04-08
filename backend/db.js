require("dotenv").config();
const mongoose = require("mongoose");
const sampleFoodData = require("./sampleFoodData");

const mongoURI = process.env.MONGO_URI;
const foodItemsCollection = process.env.FOOD_ITEMS_COLLECTION || "food_items";
const foodCategoryCollection = process.env.FOOD_CATEGORY_COLLECTION || "food_category";

const respond = (callback, err, data, categoryData, info) => {
  callback(err, data, categoryData, info);
};

module.exports = async function initDatabase(callback) {
  if (!mongoURI) {
    console.warn("MONGO_URI is not set, falling back to bundled sample data.");
    respond(
      callback,
      null,
      sampleFoodData.items,
      sampleFoodData.categories,
      { source: "fallback:env" }
    );
    return;
  }

  try {
    await mongoose.connect(mongoURI);
    console.log("Connected to MongoDB Atlas");

    const foodCollection = mongoose.connection.db.collection(foodItemsCollection);
    const categoryCollection = mongoose.connection.db.collection(foodCategoryCollection);

    const data = await foodCollection.find({}).toArray();
    const categoryData = await categoryCollection.find({}).toArray();

    respond(callback, null, data, categoryData, { source: "mongo" });
  } catch (err) {
    console.error("Database connection error:", err.message);
    respond(
      callback,
      null,
      sampleFoodData.items,
      sampleFoodData.categories,
      { source: "fallback:error", error: err.message }
    );
  }
};
