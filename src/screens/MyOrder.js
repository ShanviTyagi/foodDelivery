import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function MyOrder() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const normalizePrice = (value) => {
    if (value == null) return 0;
    if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
    if (typeof value === 'string') {
      const cleaned = value.replace(/[^0-9.]/g, '');
      if (cleaned === '') return 0;
      const parsed = Number(cleaned);
      return Number.isFinite(parsed) ? parsed : 0;
    }
    return 0;
  };

  const fetchMyOrder = async () => {
    const token = localStorage.getItem('authToken') || localStorage.getItem('token');
    if (!token) {
      setError('Please login to view your orders.');
      return;
    }

    try {
      const response = await fetch("http://localhost:5080/api/auth/myOrderData", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token
        },
        body: JSON.stringify({})
      });

      const json = await response.json();
      if (!response.ok) {
        setError(json.error || 'Failed to fetch orders');
        return;
      }

      const orderList = Array.isArray(json?.orderData?.order_data) ? json.orderData.order_data : [];
      setOrders(orderList.slice().reverse());
      setError('');
    } catch (_error) {
      setError('Failed to fetch orders');
    }
  };

  useEffect(() => {
    fetchMyOrder();
  }, []);

  return (
    <div>
      <Navbar />

      <div className='container'>
        <div className='row'>
          {error && <div className='mt-5 text-danger'>{error}</div>}

          {!error && orders.length === 0 && <div className='mt-5'>No orders found.</div>}

          {!error && orders.length > 0 && orders.map((group, groupIndex) => {
            const orderDateEntry = Array.isArray(group)
              ? group.find((entry) => entry && entry.Order_date)
              : null;
            const orderDate = orderDateEntry ? orderDateEntry.Order_date : '';
            const items = Array.isArray(group)
              ? group.filter((entry) => entry && !entry.Order_date)
              : [];
            const orderTotal = items.reduce((sum, item) => sum + normalizePrice(item.price), 0);

            return (
              <div className='col-12' key={`group-${groupIndex}`}>
                <div className='m-auto mt-5 d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3'>
                  <h5 className='mb-0'>{orderDate || 'Order'}</h5>
                  <div className='d-flex align-items-center gap-3'>
                    <span className='fs-5 text-success mb-0'>Total: Rs. {orderTotal}/-</span>
                    <span className='text-muted small'>Already paid via cart checkout</span>
                  </div>
                </div>
                <hr />

                <div className='row'>
                  {items.map((item, itemIndex) => (
                    <div className='col-12 col-md-6 col-lg-3' key={`item-${groupIndex}-${itemIndex}`}>
                      <div className="card mt-3" style={{ width: "16rem", maxHeight: "360px" }}>
                        <img src={item.img} className="card-img-top" alt={item.name || "Food"} style={{ height: "120px", objectFit: "fill" }} />
                        <div className="card-body">
                          <h5 className="card-title">{item.name}</h5>
                          <div className='container w-100 p-0' style={{ height: "38px" }}>
                            <span className='m-1'>{item.qty}</span>
                            <span className='m-1'>{item.size}</span>
                            <div className='d-inline ms-2 h-100 w-20 fs-5'>
                              Rs. {item.price}/-
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
}
