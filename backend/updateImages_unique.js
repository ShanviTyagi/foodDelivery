require("dotenv").config();
const mongoose = require("mongoose");

// Unique image URLs for each item
const uniqueImages = {
  "Veg Burger": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVnZ2llJTIwYnVyZ2VyfGVufDB8fDB8fHww",
  "Cheese Burger": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNoZWVzZSUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D",
  "Chicken Burger": "https://images.unsplash.com/photo-1562547256-c1f7c0b1e5ab?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2hpY2tlbiUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D",
  "Mushroom Burger": "https://images.unsplash.com/photo-1520072959219-c595dc870360?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG11c2hyb29tJTIwYnVyZ2VyfGVufDB8fDB8fHww",
  "Spicy Chicken Burger": "https://images.unsplash.com/photo-1585238341710-4913d3a3a48f?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BpY3klMjBidXJnZXJ8ZW58MHx8MHx8fDA%3D",
  "Cheese Pizza": "https://images.unsplash.com/photo-1599599810694-b308ca884ad1?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hlZXNlJTIwcGl6emF8ZW58MHx8MHx8fDA%3D",
  "Farmhouse Pizza": "https://images.unsplash.com/photo-1565958011504-98d7025c9cbb?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dmVnZXRhYmxlJTIwcGl6emF8ZW58MHx8MHx8fDA%3D",
  "Chicken Supreme Pizza": "https://images.unsplash.com/photo-1628840042765-356cda07f4ee?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hpY2tlbiUyMHBpenphfGVufDB8fDB8fHww",
  "Margherita Pizza": "https://images.unsplash.com/photo-1572821096145-9b492e17b7f9?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFyZ2hlcml0YSUyMHBpenphfGVufDB8fDB8fHww",
  "Veggie Delight Pizza": "https://images.unsplash.com/photo-1571407-5712f8c63e48?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHZlZ2dpZSUyMHBpenphfGVufDB8fDB8fHww",
  "Pepperoni Pizza": "https://images.unsplash.com/photo-1614049162883-c6119f1ba569?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVwcGVyb25pJTIwcGl6emF8ZW58MHx8MHx8fDA%3D",
  "Paneer Biryani": "https://images.unsplash.com/photo-1563379091339-03b21ab4a104?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Bnx8cGFuZWVyJTIwYmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D",
  "Egg Biryani": "https://images.unsplash.com/photo-1589302168068-964664565272?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D",
  "Paneer Tikka Biryani": "https://images.unsplash.com/photo-1585238341710-4913d3a3a48f?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJpcnlhbml8ZW58MHx8MHx8fDA%3D",
  "Mutton Biryani": "https://images.unsplash.com/photo-1612874742237-415c69f18122?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG11dHRvbiUyMGJpcnlhbml8ZW58MHx8MHx8fDA%3D"
};

const mongoURI = process.env.MONGO_URI;
const foodItemsCollection = process.env.FOOD_ITEMS_COLLECTION || "food_items";

async function updateImages() {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    const foodCollection = mongoose.connection.db.collection(foodItemsCollection);

    console.log("\n📸 Updating item images with unique URLs...");
    
    let updated = 0;
    let failed = 0;

    for (const [itemName, imageUrl] of Object.entries(uniqueImages)) {
      try {
        const result = await foodCollection.updateOne(
          { name: itemName },
          { $set: { image: imageUrl } }
        );

        if (result.matchedCount > 0) {
          console.log(`✅ ${itemName}`);
          updated++;
        } else {
          console.log(`❌ ${itemName}: Item not found in database`);
          failed++;
        }
      } catch (err) {
        console.log(`❌ ${itemName}: Error - ${err.message}`);
        failed++;
      }
    }

    console.log(`\n📊 Summary: ${updated} items updated, ${failed} failed`);
    await mongoose.connection.close();
    console.log("✅ Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

updateImages();
