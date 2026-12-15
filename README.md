# MERN E-Commerce Website

A full-stack E-Commerce web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The application allows users to browse products, manage shopping carts, add delivery addresses, and place orders.

## 🚀 Features

### Authentication
- User Registration
- User Login
- Password hashing using bcryptjs
- JWT-based authentication

### Product Management
- View all available products
- View product details
- Product management

### Shopping Cart
- Add products to cart
- Update cart items
- Remove products from cart
- Manage product quantities

### Address Management
- Add delivery addresses
- Manage saved addresses

### Order Management
- Place orders
- Store order details
- Manage customer orders

### Additional Features
- REST API integration
- MongoDB database integration
- Responsive frontend interface
- Image upload support

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Tailwind CSS | Styling |
| JavaScript | Programming language |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database modeling |
| Axios | API requests |
| Vite | Frontend build tool |
| JWT | Authentication |
| bcryptjs | Password hashing |

## 📁 Project Structure

```text
MERN-ECOMMERCE/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ashikkumar117792-droid/MERN-ECOMMERCE.git
cd MERN-ECOMMERCE
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5001
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend in development mode:

```bash
npm run dev
```

For normal startup:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your terminal.

### 4. Build Frontend for Production

```bash
npm run build
```

## 🔗 API Routes

Base URL: `http://localhost:5001/api`

| API Route | Purpose |
|---|---|
| `/api/auth` | User authentication |
| `/api/products` | Product operations |
| `/api/cart` | Shopping cart |
| `/api/address` | Address management |
| `/api/order` | Order management |

## 🗄️ Database Models

The application uses MongoDB with Mongoose.

- User
- Product
- Cart
- Address
- Order

## 🔐 Environment Variables

Never upload your `.env` file or expose database credentials and JWT secrets on GitHub.

## 🎯 Project Objective

The objective of this project is to develop practical full-stack development skills by building an E-Commerce application with authentication, REST APIs, database operations, cart management, and order processing.

## 👨‍💻 Author

**Ashik Kumar**

GitHub: [ashikkumar117792-droid](https://github.com/ashikkumar117792-droid)

---

⭐ If you find this project useful, consider giving it a star!

**Disclaimer:** This project is developed for educational and learning purposes.
