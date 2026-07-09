# 🍛 Tadka — Food Delivery Web App
 
A full-stack food delivery platform built with React, Node.js, Express, and MongoDB. Customers can browse a menu, add items to cart, and pay securely via Razorpay. Admins manage food items and orders through a separate dashboard.
 
🌐 **Live Demo:**
- Customer Site → [tadka.onrender.com](https://tadka.onrender.com)
- Admin Panel → [tadka-admin.onrender.com](https://tadka-admin.onrender.com)
> ⚠️ Hosted on Render's free tier — the server may take 30–60 seconds to wake up on first visit.
---
## ✨ Features
 
### Customer Site
- Browse menu with category filters and live search
- Food detail page with quantity selector
- Persistent cart (survives page refresh)
- User signup and login (JWT auth)
- Save multiple delivery addresses
- Checkout with Razorpay payment gateway (test mode)
- Order history with a visual status tracker (Placed → Preparing → Out for Delivery → Delivered)
### Admin Panel
- Separate login — only admin accounts can access
- Dashboard with stats (total items, orders, pending orders, revenue)
- Add / edit / delete food items with image upload (Cloudinary)
- Toggle item availability instantly
- View all customer orders and update order status in real time
---
## 🛠️ Tech Stack
 
### Frontend (Customer Site)
| Tech | Purpose |
|------|---------|
| React + Vite | UI framework |
| React Router | Client-side routing |
| Tailwind CSS | Styling |
| Axios | API requests |
| React Hot Toast | Notifications |
| Context API | Auth + Cart global state |
 
### Admin Panel
| Tech | Purpose |
|------|---------|
| React + Vite | UI framework |
| React Router | Client-side routing |
| Tailwind CSS | Styling |
| Axios | API requests |
 
### Backend
| Tech | Purpose |
|------|---------|
| Node.js + Express 4 | REST API server |
| MongoDB + Mongoose | Database |
| JWT + bcryptjs | Authentication |
| Multer + Cloudinary | Image uploads |
| Razorpay | Payment gateway |
 
---
## 🔐 Security Highlights
 
- Passwords hashed with **bcryptjs** before storage — never stored in plain text
- **JWT tokens** verified on every protected request via middleware
- Admin routes protected by both JWT verification + role check
- **Razorpay HMAC-SHA256 signature verified server-side** before any order is confirmed — the client can never fake a successful payment
- **Prices recalculated server-side** at checkout — cart prices sent from the browser are never trusted
---
 
## 🚀 Running Locally
 
### Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas URI)
- Cloudinary account (free tier works)
- Razorpay account (test mode keys)
