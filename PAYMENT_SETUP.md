# RAZORPAY PAYMENT GATEWAY SETUP GUIDE

## Step 1: Get Razorpay API Keys
1. Go to https://dashboard.razorpay.com/
2. Sign up or login with your account
3. Go to Settings → API Keys
4. You'll find:
   - Key ID (Publishable Key)
   - Key Secret (Secret Key)

## Step 2: Add to Backend .env file
```
RAZORPAY_KEY_ID=your_key_id_here
RAZORPAY_KEY_SECRET=your_key_secret_here
```

## Step 3: Add to Frontend .env file
```
REACT_APP_RAZORPAY_KEY_ID=your_key_id_here
```

## Backend Setup Summary
- Created `/api/payment/create-order` - Creates payment order
- Created `/api/payment/verify-payment` - Verifies and saves order
- Created `/api/payment/payment-details/:paymentId` - Get payment details

## Frontend Setup Summary
- Created `Payment.js` component - Handles payment processing
- Updated `Cart.js` - Integrates Payment component
- Razorpay script loads dynamically when needed

## Payment Flow
1. User clicks "Pay ₹XXX" button in cart
2. Frontend calls `/api/payment/create-order` to create Razorpay order
3. Razorpay checkout modal opens
4. User completes payment
5. Frontend calls `/api/payment/verify-payment` to verify signature
6. Backend saves order to database with payment details
7. User is redirected to `/myorder` page

## Testing with Razorpay
Use these test credentials in sandbox mode:
- Card: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits

## Important Notes
- Make sure RAZORPAY_KEY_SECRET is never exposed in frontend
- Always verify signature on backend
- CORS is already enabled in backend
- Orders are saved with payment_status: 'completed'
