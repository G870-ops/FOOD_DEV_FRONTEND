# 🍔 QuickBite — Full-Stack Food Delivery & Express Ordering Platform

**QuickBite** is a production-ready, full-stack food delivery and 10-minute express ordering web application built with **React 19, Vite, Three.js (WebGL), Node.js, Express 5, MongoDB, and Stripe**.

![QuickBite Hero Banner](./public/header_img.jpg)

---

## ✨ Key Features

- **1-Click Demo Login (HR / Evaluator Ready)**: Instant access without manual signup via `⚡ Demo Login (1-Click Test)`.
- **21 Food & Express Categories**: Pizza, Burgers, Biryani, Indian Thali, South Indian, Chinese, Street Food, Breakfast, Beverages, Healthy & Keto, Combos, Seafood, 10-Min Mart, and classic favorites — each with unique dish-specific photography.
- **Smart Search, Veg/Non-Veg & Mood Filters**: Instant keyword search, Pure Veg master toggle, Dietary filters (`Pure Veg`, `Non-Veg`, `Quick <= 20m`, `Under $15`, `Favorites`), Mood Picker, and Price/Rating sorting.
- **Interactive Dish Inspection & Reviews**: Rotate dishes 360° in WebGL, customize portion size (`Regular` / `Medium` / `Large`), spice level, and cooking instructions, plus submit star ratings & reviews.
- **Promo Codes & Gold VIP Pass**: Built-in coupon engine supporting **`FIRST50`** (50% off up to $15), **`FLASH15`** (15% off + free delivery), **`WELCOME10`** ($10 flat off), **`FREEDEL`**, and **Gold / VIP One Pass** (free delivery + extra 10% off).
- **Dual Payment System (COD + Stripe)**: Seamless **Cash on Delivery (COD)** and **Stripe Checkout** with automatic unpaid-order cleanup and clear error handling.
- **Live Order Tracking & PDF Invoice Download**: Real-time order status timeline (`Preparing` → `Confirmed` → `Out for Delivery` → `Delivered`) with WebGL route visualizer, 1-click **Reorder**, and **PDF Invoice Download** (`jsPDF`).
- **Mobile-First Responsive UI**: Hamburger menu drawer (`☰`), horizontal swipeable offer cards, sticky bottom cart bar, and Cyber-Neon Dark Mode.

---

## 📸 Menu Showcase

| Pizza & Burgers | Biryani & Indian Thali | Express & Beverages |
| :---: | :---: | :---: |
| ![Pizza](./src/assets/menus/margherita_pizza.jpg) | ![Biryani](./src/assets/menus/biryani.jpg) | ![Beverages](./src/assets/menus/beverages.jpg) |

---

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router v7, Axios, Three.js, jsPDF, Vite
- **Backend**: Node.js, Express 5, MongoDB (Mongoose), JWT, Bcrypt, Multer, Stripe
- **Admin Dashboard**: React 19, Vite, React Toastify, Axios

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Set `VITE_BACKEND_URL` in `.env` to point to your backend API URL.
