import React, { useState } from 'react';
import { useCart, useDispatchCart } from './ContextReducer';

export default function Payment() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const cart = useCart();
  const dispatch = useDispatchCart();

  // Calculate total amount
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setError('');
    setSuccess('');

    try {
      const totalAmount = getTotalPrice();

      if (totalAmount <= 0) {
        setError('Cart is empty. Please add items to cart.');
        setIsProcessing(false);
        return;
      }

      // Step 1: Create order on backend
      const orderResponse = await fetch('http://localhost:5080/api/payment/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'authToken': localStorage.getItem('authToken') || localStorage.getItem('token')
        },
        body: JSON.stringify({
          amount: totalAmount,
          currency: 'INR',
          description: 'Food Order Payment',
          receipt: `order_${Date.now()}`
        })
      });

      const orderData = await orderResponse.json();

      if (!orderData.success) {
        throw new Error(orderData.message || 'Failed to create order');
      }

      // Step 2: Open Razorpay Checkout
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Food Delivery',
        description: 'Order Food Online',
        order_id: orderData.orderId,
        handler: async (response) => {
          try {
            // Step 3: Verify payment on backend
            const verifyResponse = await fetch('http://localhost:5080/api/payment/verify-payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'authToken': localStorage.getItem('authToken') || localStorage.getItem('token')
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                items: cart,
                totalPrice: totalAmount
              })
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.success) {
              setSuccess('Payment successful! Order placed successfully.');
              // Clear cart after successful payment
              dispatch({ type: 'DROP' });
              // Redirect to orders page after 2 seconds
              setTimeout(() => {
                window.location.href = '/myorder';
              }, 2000);
            } else {
              setError(verifyData.message || 'Payment verification failed');
            }
          } catch (err) {
            setError('Error verifying payment: ' + err.message);
          }
        },
        prefill: {
          name: localStorage.getItem('userName') || 'Customer',
          email: localStorage.getItem('userEmail') || ''
        },
        theme: {
          color: '#3399cc'
        },
        modal: {
          ondismiss: function () {
            setError('Payment cancelled by user');
            setIsProcessing(false);
          }
        }
      };

      // Load Razorpay script if not already loaded
      if (!window.Razorpay) {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => {
          const razorpay = new window.Razorpay(options);
          razorpay.open();
        };
        script.onerror = () => {
          setError('Failed to load payment gateway');
          setIsProcessing(false);
        };
        document.body.appendChild(script);
      } else {
        const razorpay = new window.Razorpay(options);
        razorpay.open();
      }
    } catch (err) {
      setError('Error: ' + err.message);
      setIsProcessing(false);
    }
  };

  return (
    <div>
      <button
        className="btn btn-success w-100"
        onClick={handlePayment}
        disabled={isProcessing || cart.length === 0}
      >
        {isProcessing ? 'Processing...' : `Pay ₹${getTotalPrice()}`}
      </button>

      {error && (
        <div className="alert alert-danger mt-3" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success mt-3" role="alert">
          {success}
        </div>
      )}
    </div>
  );
}
