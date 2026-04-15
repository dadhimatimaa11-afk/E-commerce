# E-commerce Backend

A full-stack backend service for managing products, orders, and users in an e-commerce platform.  
This project is built with **Node.js, Express.js, and MongoDB**.

---

##  Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JWT
- **Other Tools:** Nodemailer, Middleware, Utilities

---

## Folder Structure
E-commerce/
│
├── ayurbackend/       # Backend code
│   ├── controllers/   # Business logic
│   ├── models/        # Mongoose schemas
│   ├── routes/        # API routes
│   ├── utils/         # Helper functions
│   ├── server.js      # Entry point
│   ├── .env           # Environment variables
│   ├── package.json   # Dependencies
│   └── ...
│
└── project/           # Frontend (React + Vite)
├── src/
├── public/
├── package.json
└── ...


---

##  Setup Instructions

### 1️ Clone the repository
```bash
git clone https://github.com/dadhimatimaa11-afk/E-commerce.git
cd E-commerce

cd ayurbackend
npm install

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

npm start

cd ../project
npm install
npm run dev

🔑 Features
.Product management (CRUD APIs)

.User authentication with JWT

.Order handling

.Secure environment variable management

.RESTful API design

.Responsive frontend (React + Vite)
