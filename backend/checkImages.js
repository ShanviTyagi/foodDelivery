require("dotenv").config();
const mongoose = require("mongoose");

const mongoURI = process.env.MONGO_URI;
const foodItemsCollection = process.env.FOOD_ITEMS_COLLECTION || "food_items";

async function checkImages() {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    const foodCollection = mongoose.connection.db.collection(foodItemsCollection);
    const items = await foodCollection.find({}).toArray();

    console.log("\n📊 Checking all items and their images:\n");

    let withImages = 0;
    let withoutImages = 0;

    items.forEach((item, idx) => {
      const hasImage = item.image && item.image.trim().length > 0;
      const status = hasImage ? "✅" : "❌";
      const imagePreview = hasImage ? item.image.substring(0, 80) + "..." : "NO IMAGE";
      
      console.log(`${idx + 1}. ${status} ${item.name}`);
      console.log(`   ${imagePreview}\n`);

      if (hasImage) {
        withImages++;
      } else {
        withoutImages++;
      }
    });

    console.log(`\n📈 Summary:`);
    console.log(`✅ Items with images: ${withImages}`);
    console.log(`❌ Items without images: ${withoutImages}`);
    
    await mongoose.connection.close();
    console.log("\n✅ Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

checkImages();
