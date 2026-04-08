require("dotenv").config();

const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const axios = require('axios');

const User = require('../models/User');
const Order = require('../models/Orders');
const fetchUser = require('../middleware/fetchdetails');

const router = express.Router();
const jwtSecret = process.env.JWT_SECRET || "dev_jwt_secret_change_me";
const openCageApiKey = process.env.OPENCAGE_API_KEY;

const createToken = (userId) => jwt.sign({ user: { id: userId } }, jwtSecret);

const getValidationErrors = (req) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return errors.array().map((error) => ({
      field: error.path,
      message: error.msg
    }));
  }
  return null;
};

router.post('/createuser', [
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 5 }).withMessage('Password must be at least 5 characters'),
  body('name').isLength({ min: 3 }).withMessage('Name must be at least 3 characters')
], async (req, res) => {
  const errors = getValidationErrors(req);
  if (errors) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    const { name, email, password } = req.body;
    const location = req.body.location || "Not provided";

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: "Email already exists"
      });
    }

    const salt = await bcrypt.genSalt(10);
    const securePass = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      password: securePass,
      email,
      location
    });

    const authToken = createToken(user.id);
    return res.status(201).json({ success: true, authToken });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({
        success: false,
        error: "Email already exists"
      });
    }

    return res.status(500).json({ success: false, error: "Server Error" });
  }
});

router.post('/login', [
  body('email', 'Enter a valid email').isEmail(),
  body('password', 'Password cannot be blank').exists()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, error: "Try logging in with correct credentials" });
    }

    const pwdCompare = await bcrypt.compare(password, user.password);
    if (!pwdCompare) {
      return res.status(401).json({ success: false, error: "Try logging in with correct credentials" });
    }

    const authToken = createToken(user.id);
    return res.json({ success: true, authToken });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server Error" });
  }
});

const getUserDetails = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }
    return res.json(user);
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server Error" });
  }
};

router.get('/getuser', fetchUser, getUserDetails);
router.post('/getuser', fetchUser, getUserDetails);

router.post('/getlocation', async (req, res) => {
  try {
    if (!openCageApiKey) {
      return res.status(500).json({ error: "Location service not configured. Set OPENCAGE_API_KEY." });
    }

    const lat = req.body?.latlong?.lat;
    const long = req.body?.latlong?.long;

    if (lat == null || long == null) {
      return res.status(400).json({ error: "latlong.lat and latlong.long are required" });
    }

    const query = encodeURIComponent(`${lat},${long}`);
    const url = `https://api.opencagedata.com/geocode/v1/json?q=${query}&key=${openCageApiKey}`;
    const apiResponse = await axios.get(url);

    const components = apiResponse?.data?.results?.[0]?.components;
    if (!components) {
      return res.status(404).json({ error: "Location not found for supplied coordinates" });
    }

    const locationParts = [
      components.village,
      components.town,
      components.city,
      components.county,
      components.state_district,
      components.state
    ].filter(Boolean);

    const postcode = components.postcode ? `\n${components.postcode}` : "";
    return res.json({ location: `${locationParts.join(",")}${postcode}` });
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
});

const getFoodData = async (_req, res) => {
  try {
    const items = Array.isArray(global.foodData) ? global.foodData : [];
    const categories = Array.isArray(global.foodCategory) ? global.foodCategory : [];
    
    // Log the food data structure
    console.log("\n📦 FOOD DATA RESPONSE:");
    console.log(`Source: ${global.foodDataSource}`);
    console.log(`Total items: ${items.length}`);
    console.log(`Total categories: ${categories.length}`);
    
    if (items.length > 0) {
      console.log("\n🍔 First item structure:");
      console.log(JSON.stringify(items[0], null, 2));
    }
    
    if (items.length === 0 || categories.length === 0) {
      console.warn(
        `⚠️ Warning: Returning ${items.length} items and ${categories.length} categories from ${global.foodDataSource}.`
      );
    }
    
    return res.json([items, categories]);
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
};

router.get('/foodData', getFoodData);
router.post('/foodData', getFoodData);

const getMyOrders = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("email");
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const orderData = await Order.findOne({ email: user.email });
    return res.json({
      orderData: orderData || { email: user.email, order_data: [] }
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server Error" });
  }
};

router.get('/myOrderData', fetchUser, getMyOrders);
router.post('/myOrderData', fetchUser, getMyOrders);

module.exports = router;
