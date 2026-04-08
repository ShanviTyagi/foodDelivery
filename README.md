# GoFood - MERN Food Delivery App

A full-stack food ordering app with authentication, searchable menu categories, cart management, checkout, and order history.

## Features

- User signup and login with JWT-based authentication
- Fetch address by current geolocation (OpenCage API)
- Browse food items by category
- Search menu items
- Add/update/remove cart items with size and quantity
- Place orders and view past orders

## Tech Stack

### Frontend
- React (Create React App)
- React Router
- Context API + `useReducer` for cart state
- Bootstrap + MUI Icons

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs for auth
- express-validator for request validation

## Project Structure

```text
my-app/
  backend/
    middleware/
    models/
    Routes/
    db.js
    index.js
  public/
  src/
    components/
    screens/
    App.js
  package.json
```

## Prerequisites

- Node.js (recommended v18+)
- npm
- MongoDB Atlas cluster (or MongoDB instance)

## Local Setup

1. Install frontend dependencies:
   ```bash
   cd my-app
   npm install
   ```
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Start backend server:
   ```bash
   cd backend
   node index.js
   ```
   Optional hot reload:
   ```bash
   npx nodemon index.js
   ```
4. Start frontend in a second terminal:
   ```bash
   cd my-app
   npm start
   ```
5. Open `http://localhost:3000`

## Default Ports

- Frontend: `3000`
- Backend: `5080`

## API Endpoints

Base URL: `http://localhost:5080`

### Auth and User

- `POST /api/auth/createuser`
  - Body: `{ name, email, password, location }`
- `POST /api/auth/login`
  - Body: `{ email, password }`
- `POST /api/auth/getuser`
  - Headers: `auth-token`

### Utility

- `POST /api/auth/getlocation`
  - Body: `{ latlong: { lat, long } }`

### Food and Orders

- `POST /api/auth/foodData`
- `POST /api/auth/orderData`
  - Body: `{ order_data, email, order_date }`
- `POST /api/auth/myOrderData`
  - Body: `{ email }`

## Data Models

### `User`
- `name` (String, required)
- `location` (String, required)
- `email` (String, required, unique)
- `password` (String, required, hashed)
- `date` (Date, default now)

### `Order`
- `email` (String, required, unique)
- `order_data` (Array, required)

## Required MongoDB Collections

The backend expects these collections in the selected database:

- `food_items`
- `food_category`
- `users` (created automatically by Mongoose model)
- `orders` (created automatically by Mongoose model)

## Frontend Scripts

From `my-app`:

- `npm start` - run dev server
- `npm run build` - create production build
- `npm test` - run tests

## Important Security Note

This project currently has sensitive values hardcoded in source files (`backend/db.js`, `backend/Routes/Auth.js`, `backend/middleware/fetchdetails.js`), including:

- MongoDB connection URI
- JWT secret
- OpenCage API key

Before deployment, move these to environment variables and do not commit secrets to Git.

## Known Constraints

- Backend CORS is currently configured for `http://localhost:3000` only.
- Backend `package.json` does not currently include `start`/`dev` scripts.

## Future Improvements

- Add role-based auth and token expiry handling
- Add payment gateway integration
- Add admin panel for food management
- Add backend test suite and API docs (Swagger/Postman collection)
