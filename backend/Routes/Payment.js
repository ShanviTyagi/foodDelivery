require("dotenv").config();
const express = require('express');
const Razorpay = require('razorpay');
const router = express.Router();
const crypto = require('crypto');
const Order = require('../models/Orders');
const fetchUser = require('../middleware/fetchdetails');

// Validate Razorpay credentials
const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;
const razorpay =
  RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET
    ? new Razorpay({
        key_id: RAZORPAY_KEY_ID,
        key_secret: RAZORPAY_KEY_SECRET
      })
    : null;

if (!razorpay) {
  console.warn('Razorpay credentials missing; payment routes will reject requests until keys are configured.');
}

const normalizePrice = (value) => {
  if (value == null) return 0;
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  if (typeof value === 'string') {
    const cleaned = value.replace(/[^0-9.]/g, '');
    if (cleaned === '') return 0;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
};

const buildOrderItems = (items = []) => {
  if (!Array.isArray(items)) return [];
  return items.map((item) => ({
    id: item.id || item._id || '',
    name: item.name || 'Item',
    price: normalizePrice(item.price),
    qty: Number(item.qty) || 1,
    size: item.size || 'Regular',
    img: item.img || item.image || ''
  }));
};

const appendOrderHistory = async (email, items, amount, paymentId, orderId) => {
  const orderedItems = buildOrderItems(items);
  const timestamp = new Date().toLocaleString();
  const orderRecord = [
    {
      Order_date: timestamp,
      Payment_id: paymentId,
      Order_id: orderId,
      Amount: amount,
      Status: 'completed'
    },
    ...orderedItems
  ];

  await Order.findOneAndUpdate(
    { email },
    { $push: { order_data: orderRecord } },
    { upsert: true, setDefaultsOnInsert: true }
  );
};

// Create Order for Payment
router.post('/create-order', fetchUser, async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt, description } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid amount' });
    }

    if (!razorpay) {
      return res.status(500).json({
        success: false,
        message: 'Payment provider is not configured on the server.'
      });
    }

    const options = {
      amount: Math.round(amount * 100), // Convert to paise
      currency: currency,
      receipt: receipt || `receipt_${Date.now()}`,
      description: description || 'Food Order Payment'
    };

    const order = await razorpay.orders.create(options);

    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create payment order',
      error: error.message 
    });
  }
});

// Verify Payment
router.post('/verify-payment', fetchUser, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, items, totalPrice } = req.body;

    if (!razorpay) {
      return res.status(500).json({
        success: false,
        message: 'Payment provider is not configured on the server.'
      });
    }

    // Verify signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ 
        success: false, 
        message: 'Payment verification failed - Invalid signature' 
      });
    }

    // Payment verified successfully - Save order to database
    const userEmail = req.user.email;
    
    const orderAmount = Number(totalPrice) || 0;
    await appendOrderHistory(userEmail, items, orderAmount, razorpay_payment_id, razorpay_order_id);

    res.json({ 
      success: true, 
      message: 'Payment verified and order saved',
      paymentId: razorpay_payment_id
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Payment verification error',
      error: error.message 
    });
  }
});

// Get Payment Details
router.get('/payment-details/:paymentId', fetchUser, async (req, res) => {
  try {
    const paymentId = req.params.paymentId;
    if (!razorpay) {
      return res.status(500).json({
        success: false,
        message: 'Payment provider is not configured on the server.'
      });
    }
    const payment = await razorpay.payments.fetch(paymentId);

    res.json({
      success: true,
      payment: {
        id: payment.id,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
        method: payment.method,
        contact: payment.contact,
        email: payment.email,
        created_at: new Date(payment.created_at * 1000)
      }
    });
  } catch (error) {
    console.error('Error fetching payment details:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch payment details',
      error: error.message 
    });
  }
});

module.exports = router;
