# Food Delivery API Testing

Base URL:

```text
http://localhost:5080/api/auth
```

## Token Usage (Protected Routes)

Protected routes accept token in any one of these:

1. Header: `auth-token: <token>`
2. Header: `Authorization: Bearer <token>`
3. Body: `{ "authToken": "<token>" }`
4. Query: `?authToken=<token>`

## 1) Create User

Endpoint:

```text
POST /createuser
```

Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "location": "Not provided"
}
```

Notes:
- `location` is optional. If missing, backend stores `"Not provided"`.
- If email already exists, API returns `409`.

## 2) Login

Endpoint:

```text
POST /login
```

Body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Success response contains:

```json
{
  "success": true,
  "authToken": "..."
}
```

## 3) Food Data

Endpoints:

```text
GET /foodData
POST /foodData
```

No token required.

## 4) Get User Details (Protected)

Endpoints:

```text
GET /getuser
POST /getuser
```

Quick browser-style test:

```text
http://localhost:5080/api/auth/getuser?authToken=YOUR_TOKEN
```

## 5) Get Location

Endpoint:

```text
POST /getlocation
```

Body:

```json
{
  "latlong": {
    "lat": 40.7128,
    "long": -74.006
  }
}
```

## 6) Place Order (Protected)

Endpoint:

```text
POST /orderData
```

Body:

```json
{
  "order_data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "Margherita",
      "qty": 2,
      "size": "full",
      "price": 800,
      "img": "/images/margherita.jpg"
    }
  ],
  "order_date": "Mar 31 2026"
}
```

Notes:
- Email is derived from token user, not from request body.
- `GET /orderData` returns `405 Method Not Allowed`.

## 7) My Orders (Protected)

Endpoints:

```text
GET /myOrderData
POST /myOrderData
```

Returns:

```json
{
  "orderData": {
    "_id": "...",
    "email": "john@example.com",
    "order_data": []
  }
}
```

## Common Errors

- `409 Email already exists`: user already registered.
- `401 Invalid Auth Token`: missing/invalid/expired token.
- `400 order_data must be a non-empty array`: invalid order payload.
- `405 Method Not Allowed`: wrong HTTP method for endpoint.
