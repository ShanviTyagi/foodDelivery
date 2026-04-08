require("dotenv").config();
const express = require('express');
const cors = require('cors');

global.foodData = [];
global.foodCategory = [];
global.foodDataSource = "unknown";

require('./db')(function loadInitialData(err, data, categoryData, info) {
  if (err) {
    console.error("❌ Database initialization error:", err.message);
  }
  if (Array.isArray(data)) {
    global.foodData = data;
  }
  if (Array.isArray(categoryData)) {
    global.foodCategory = categoryData;
  }
  if (info?.source) {
    global.foodDataSource = info.source;
  }
  
  // Log startup data
  console.log("\n" + "=".repeat(60));
  console.log("✅ DATABASE INITIALIZATION COMPLETE");
  console.log("=".repeat(60));
  console.log(`📦 Source: ${global.foodDataSource}`);
  console.log(`🍔 Food items loaded: ${global.foodData.length}`);
  console.log(`🏷️  Categories loaded: ${global.foodCategory.length}`);
  
  if (global.foodData.length > 0) {
    console.log("\n📸 First item image fields:");
    const item = global.foodData[0];
    console.log(`   - img: ${item.img || "NOT SET"}`);
    console.log(`   - image: ${item.image || "NOT SET"}`);
    console.log(`   - imgUrl: ${item.imgUrl || "NOT SET"}`);
    console.log(`   - imageUrl: ${item.imageUrl || "NOT SET"}`);
    console.log(`   - url: ${item.url || "NOT SET"}`);
  }
  console.log("=".repeat(60) + "\n");
});

const app = express();
const port = Number(process.env.PORT) || 5080;

app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "auth-token", "authorization"],
  credentials: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text({ type: "text/plain" }));

// Allow tools that send raw JSON string with text/plain or no explicit JSON parser.
app.use((req, _res, next) => {
  if (typeof req.body === "string" && req.body.trim()) {
    try {
      req.body = JSON.parse(req.body);
    } catch (_error) {
      // Keep original string body if it is not valid JSON.
    }
  }
  next();
});

app.get('/', (_req, res) => {
  res.json({ status: "ok", message: "FoodDelivery backend is running" });
});

app.use('/api/auth', require('./Routes/Auth'));

app.use('/api/payment', require('./Routes/Payment'));

app.use('/api', (req, res) => {
  res.status(404).json({
    error: "Route not found",
    method: req.method,
    path: req.originalUrl
  });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
