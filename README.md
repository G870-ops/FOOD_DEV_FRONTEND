Listed directory Food_Delivery
Listed directory backend
Listed directory frontend
Listed directory admin
Listed directory routes
Listed directory controllers
Listed directory models
Listed directory middleware
Listed directory config
Viewed server.js:1-41
Listed directory src
Listed directory pages
Listed directory components
Listed directory src
Listed directory pages
Listed directory components
Viewed db.js:1-6
Viewed auth.js:1-19
Viewed foodModel.js:1-13
Viewed orderModel.js:1-15
Viewed userModel.js:1-12
Viewed foodController.js:1-60
Viewed userController.js:1-75
Viewed cartController.js:1-53
Viewed orderController.js:1-123
Viewed foodRoute.js:1-33
Viewed orderRoute.js:1-13
Viewed cartRoute.js:1-11
Viewed StoreContext.jsx:1-111
Viewed App.jsx:1-36
Viewed App.jsx:1-34
Viewed Home.jsx:1-21
Viewed PlaceOrder.jsx:1-116
Viewed Verify.jsx:1-41
Viewed MyOrders.jsx:1-71
Viewed Add.jsx:1-100
Viewed Orders.jsx:1-108
Viewed Navbar.jsx:1-71
Viewed LoginPopup.jsx:1-106
Viewed FoodItem.jsx:1-130

# Complete Architecture, Code Structure & Workflow Guide

This document provides a complete, step-by-step breakdown of the **Food Delivery** full-stack application. It covers both the **Frontend** (Customer App & Admin Panel) and the **Backend** (REST API & Database), detailing code structure, feature sets, and end-to-end data flows.

---

## 1. High-Level Architecture Overview

```
                               ┌───────────────────────────────────────────────┐
                               │           MongoDB Atlas Database              │
                               │   (users, foods, orders collections)          │
                               └──────────────────────▲────────────────────────┘
                                                      │ Mongoose Models
                               ┌──────────────────────▼────────────────────────┐
                               │               Backend API                     │
                               │        (Node.js + Express.js :4000)          │
                               │   - JWT Auth Middleware   - Multer Storage    │
                               │   - Stripe Checkout       - Static Images     │
                               └──────────────▲──────────────────▲─────────────┘
                                              │                  │
                         REST API / JSON      │                  │ REST API / FormData
                                              │                  │
                ┌─────────────────────────────┴────┐        ┌────┴─────────────────────────────┐
                │        Frontend Web App          │        │        Admin Dashboard           │
                │        (React + Vite)            │        │        (React + Vite)            │
                │  - Menu browsing & filtering     │        │  - Add / Upload food items       │
                │  - Cart & DB synchronization     │        │  - List & Delete food items      │
                │  - Stripe payment integration    │        │  - Manage orders & update status │
                │  - My Orders live tracking       │        └──────────────────────────────────┘
                │  - Cyber / Light theme toggle    │
                └──────────────────────────────────┘
```

The system is split into three independent applications:
1. [backend](file:///d:/android%20Computer/Food_Delivery/backend): Express.js REST API interacting with MongoDB Atlas and Stripe.
2. [frontend](file:///d:/android%20Computer/Food_Delivery/frontend): React client application for browsing menus, managing cart items, checking out, and tracking orders.
3. [admin](file:///d:/android%20Computer/Food_Delivery/admin): React administration panel for adding food dishes, removing items, and managing incoming orders.

---

## 2. Backend Code Structure & Modules

The backend resides in [d:/android Computer/Food_Delivery/backend](file:///d:/android%20Computer/Food_Delivery/backend) and follows the standard MVC (Model-View-Controller / Router-Controller-Model) design pattern:

```
backend/
├── config/
│   └── db.js                 # MongoDB connection using Mongoose
├── controllers/
│   ├── cartController.js     # Add, remove, and retrieve user cart items
│   ├── foodController.js     # Add, list, and delete food items
│   ├── orderController.js    # Place orders, Stripe checkout, verify, order status
│   └── userController.js     # User registration, bcrypt hashing, JWT login
├── middleware/
│   └── auth.js               # JWT verification middleware protecting user routes
├── models/
│   ├── foodModel.js          # Mongoose schema for food dishes
│   ├── orderModel.js         # Mongoose schema for customer orders
│   └── userModel.js          # Mongoose schema for registered users & cart data
├── routes/
│   ├── cartRoute.js          # /api/cart endpoints
│   ├── foodRoute.js          # /api/food endpoints + Multer file upload setup
│   ├── orderRoute.js         # /api/order endpoints
│   └── userRoute.js          # /api/user endpoints
├── uploads/                  # Directory where uploaded food dish images are saved
├── server.js                 # Express server configuration, middleware, route mounting
├── package.json              # Backend dependencies (express, mongoose, stripe, bcrypt, jwt)
└── vercel.json               # Serverless deployment configuration
```

### Detailed Backend Components:

*   **Server Entry ([server.js](file:///d:/android%20Computer/Food_Delivery/backend/server.js)):**
    *   Initializes Express on port `4000`.
    *   Applies `cors()` and `express.json()`.
    *   Connects to MongoDB Atlas via `connectDB()`.
    *   Mounts route handlers:
        *   `/api/food` ➔ [foodRoute.js](file:///d:/android%20Computer/Food_Delivery/backend/routes/foodRoute.js)
        *   `/api/user` ➔ [userRoute.js](file:///d:/android%20Computer/Food_Delivery/backend/routes/userRoute.js)
        *   `/api/cart` ➔ [cartRoute.js](file:///d:/android%20Computer/Food_Delivery/backend/routes/cartRoute.js)
        *   `/api/order` ➔ [orderRoute.js](file:///d:/android%20Computer/Food_Delivery/backend/routes/orderRoute.js)
        *   `/images` ➔ Serves static uploaded image files from the `uploads/` folder.

*   **Database Config ([config/db.js](file:///d:/android%20Computer/Food_Delivery/backend/config/db.js)):**
    *   Uses Mongoose to connect to the MongoDB Atlas cluster (`Food_Delivery` database).

*   **Database Schemas & Models ([models/](file:///d:/android%20Computer/Food_Delivery/backend/models)):**
    *   [userModel.js](file:///d:/android%20Computer/Food_Delivery/backend/models/userModel.js): Holds `name`, `email` (unique), `password` (hashed), and `cartData` (an object mapping `itemId: quantity`). Configured with `{ minimize: false }` to keep empty cart objects in MongoDB.
    *   [foodModel.js](file:///d:/android%20Computer/Food_Delivery/backend/models/foodModel.js): Defines each dish with `name`, `description`, `price`, `image` filename, and `category` (e.g., Salad, Rolls, Deserts, Sandwich, Cake, Pure Veg, Pasta, Noodles).
    *   [orderModel.js](file:///d:/android%20Computer/Food_Delivery/backend/models/orderModel.js): Stores `userId`, ordered `items` array, `amount`, `address` object, order `status` (defaults to `"Food Processing"`), `date`, and `payment` boolean (defaults to `false`).

*   **Authentication Middleware ([middleware/auth.js](file:///d:/android%20Computer/Food_Delivery/backend/middleware/auth.js)):**
    *   Extracts the `token` header from incoming HTTP requests.
    *   Decodes and validates the token using `jwt.verify(token, process.env.JWT_SECRET)`.
    *   Injects the authenticated user's ID into `req.body.userId`, securing private cart and order actions.

*   **Controllers & Business Logic ([controllers/](file:///d:/android%20Computer/Food_Delivery/backend/controllers)):**
    *   [userController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/userController.js):
        *   `registerUser`: Validates email with `validator.isEmail()`, enforces 8+ character password, hashes password using `bcrypt.hash()` with salt factor 10, creates the user, and signs a JWT token with `jwt.sign({ id })`.
        *   `loginUser`: Finds the user by email, verifies password via `bcrypt.compare()`, and returns a signed JWT token.
    *   [foodController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/foodController.js):
        *   `addFood`: Extracts Multer's stored filename (`req.file.filename`) and saves name, description, price, and category into the database.
        *   `listFood`: Retrieves all foods via `foodModel.find({})`.
        *   `removeFood`: Locates item by ID, deletes the local image file from the disk using `fs.unlink()`, and removes the document from MongoDB.
    *   [cartController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/cartController.js):
        *   `addToCart`: Increments item count in the user's `cartData` dictionary and updates MongoDB.
        *   `removeFromCart`: Decrements item count in `cartData` and updates MongoDB.
        *   `getCart`: Returns the user's current `cartData` for state synchronization across sessions.
    *   [orderController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/orderController.js):
        *   `placeOrder`: Creates an unpaid order in MongoDB, clears the user's cart in the database, formats line items (converting USD to INR at `item.price * 100 * 95.08`), includes a $2 delivery fee line item, and creates a Stripe Checkout session.
        *   `verifyOrder`: Called after Stripe redirection; if `success === "true"`, marks `payment: true` on the order.
        *   `userOrders`: Queries all orders matching `userId` for the logged-in customer.
        *   `listOrders`: Queries all orders across all customers for the admin dashboard.
        *   `updateStatus`: Updates an order's status (`"Food Processing"`, `"Out for delivery"`, or `"Delivered"`).

---

## 3. Frontend Code Structure & Modules

The client-facing React application is located in [d:/android Computer/Food_Delivery/frontend](file:///d:/android%20Computer/Food_Delivery/frontend):

```
frontend/
├── src/
│   ├── assets/
│   │   └── assets.js             # Image imports, icons, categories, and fallback mock lists
│   ├── components/
│   │   ├── AppDownload/          # Promotional banners for mobile app downloads
│   │   ├── ExploreMenu/          # Horizontal category scroll bar with active states
│   │   ├── FoodDisplay/          # Grid view rendering food items filtered by category
│   │   ├── FoodItem/             # Individual dish card: 3D inspect view, currency toggle, add/remove
│   │   ├── Footer/               # Site footer with contact info and copyright
│   │   ├── Header/               # Hero banner with call-to-action button
│   │   ├── LoginPopup/           # Modal for Login & Register forms
│   │   └── Navbar/               # Navigation, logo, theme toggle (light/dark), cart counter, profile
│   ├── context/
│   │   └── StoreContext.jsx      # Global React Context provider managing state & API sync
│   ├── pages/
│   │   ├── Cart/                 # Cart breakdown, quantity controls, promo code, subtotal
│   │   ├── Home/                 # Landing page composing Header, ExploreMenu, FoodDisplay, AppDownload
│   │   ├── MyOrders/             # Order history view with live status pill and 'Track Order' button
│   │   ├── PlaceOrder/           # Multi-input delivery address form and Stripe checkout trigger
│   │   └── Verify/               # Landing page for Stripe payment return redirect
│   ├── App.jsx                   # Route declarations and root layout
│   ├── index.css                 # Global theme variables, dark mode styling, base layout
│   └── main.jsx                  # ReactDOM root render with BrowserRouter and StoreContextProvider
├── package.json
└── vite.config.js
```

### Key Frontend Components & States:

*   **Global State ([context/StoreContext.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/context/StoreContext.jsx)):**
    *   Central state manager wrapping the entire application.
    *   `cartItems`: An object storing `{ [itemId]: quantity }`.
    *   `token`: JWT authentication token saved to both React state and `localStorage`.
    *   `food_list`: Dynamically fetched from the backend (`GET /api/food/list`).
    *   `theme`: Cyber-neon / light theme switcher stored in `localStorage`.
    *   `addToCart(id)` / `removeFromCart(id)`: Optimistically modifies local React state, then asynchronously calls `/api/cart/add` or `/api/cart/remove` if logged in.
    *   `getTotalCartAmount()`: Calculates total price across all active cart items.
    *   `loadCartData(token)`: Loads cart state saved in MongoDB when the user signs in or refreshes the page.

*   **Navigation & User Header ([components/Navbar/Navbar.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/components/Navbar/Navbar.jsx)):**
    *   Links to Menu, Mobile App, Contact, and Home.
    *   Theme toggle button switching between Light and Cyber-Neon modes.
    *   Cart icon showing a notification dot when `totalCart > 0`.
    *   Authentication toggle: Displays "Sign In" button if unauthenticated; displays user profile dropdown with "Orders" and "Logout" links when logged in.

*   **Interactive Dish Cards ([components/FoodItem/FoodItem.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/components/FoodItem/FoodItem.jsx)):**
    *   Renders image with fallback protection against broken image URLs.
    *   **3D View Mode**: A button triggering an interactive 3D rotation preview card.
    *   **Currency Toggle**: Allows users to click the price to switch between USD (`$`) and INR (`₹` with conversion rate `95.08`).
    *   Add-to-cart counter: Shows a single "+" button when empty, changing to a `[-] [count] [+]` control when items are in the cart.

*   **Checkout & Order Placement ([pages/PlaceOrder/PlaceOrder.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/pages/PlaceOrder/PlaceOrder.jsx)):**
    *   Captures shipping details (`firstName`, `lastName`, `email`, `street`, `city`, `state`, `zipcode`, `country`, `phone`).
    *   Guards against unauthorized or empty-cart access by redirecting to `/cart`.
    *   Posts payload to `/api/order/place` and redirects browser directly to Stripe's hosted checkout page via `window.location.replace(session_url)`.

*   **Order Verification ([pages/Verify/Verify.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/pages/Verify/Verify.jsx)):**
    *   Listens to URL query params `?success=true&orderId=...`.
    *   Calls `/api/order/verify` on the backend and redirects the user to `/myorders`.

*   **Order History ([pages/MyOrders/MyOrders.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/pages/MyOrders/MyOrders.jsx)):**
    *   Fetches past orders with `/api/order/userorders`.
    *   Displays parcel icon, item summary, total price, and colored status indicator (`Food Processing`, `Out for delivery`, `Delivered`).
    *   Includes a "Track Order" button to re-fetch and refresh status.

---

## 4. Admin Panel Code Structure & Modules

The administration dashboard is located in [d:/android Computer/Food_Delivery/admin](file:///d:/android%20Computer/Food_Delivery/admin):

```
admin/
├── src/
│   ├── assets/
│   │   └── assets.js             # Admin icons (logo, upload area, parcel, list icon, etc.)
│   ├── components/
│   │   ├── Navbar/               # Admin top navbar with logo and profile image
│   │   └── Sidebar/              # Navigation sidebar with links to Add, List, and Orders
│   ├── pages/
│   │   ├── Add/                  # Form to upload new food item with picture and price
│   │   ├── List/                 # Table of all dishes with image preview and delete buttons
│   │   └── Orders/               # Order fulfillment dashboard with live status dropdowns
│   ├── App.jsx                   # Admin routing & Toast notification container
│   ├── index.css                 # Admin styles
│   └── main.jsx
├── package.json
└── vite.config.js
```

### Key Admin Pages:

*   **Add Item ([pages/Add/Add.jsx](file:///d:/android%20Computer/Food_Delivery/admin/src/pages/Add/Add.jsx)):**
    *   Provides file upload input with instant local preview (`URL.createObjectURL(image)`).
    *   Inputs: `name`, `description`, `price`, and `category` select.
    *   Constructs a `FormData` object and submits via `POST /api/food/add`.
    *   Uses `react-toastify` to show success or error notifications.

*   **List Items ([pages/List/List.jsx](file:///d:/android%20Computer/Food_Delivery/admin/src/pages/List/List.jsx)):**
    *   Queries `GET /api/food/list`.
    *   Displays dishes in a table with thumbnail, title, category, and price.
    *   Includes an "X" button triggering `POST /api/food/remove` with `{ id }` to delete both the database entry and image file.

*   **Order Management ([pages/Orders/Orders.jsx](file:///d:/android%20Computer/Food_Delivery/admin/src/pages/Orders/Orders.jsx)):**
    *   Queries `GET /api/order/list` to display all placed customer orders.
    *   Displays customer delivery address, phone number, purchased items list, and total amount.
    *   Provides a status `<select>` dropdown (`Food Processing`, `Out for delivery`, `Delivered`). Changing the selection calls `POST /api/order/status` to immediately update the order status in MongoDB.

---

## 5. Complete Step-by-Step System Workflows

### Workflow 1: User Registration & Authentication Flow
1. **User opens modal:** User clicks "Sign In" in [Navbar.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/components/Navbar/Navbar.jsx), setting `showLogin(true)`.
2. **Form Input:** In [LoginPopup.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/components/LoginPopup/LoginPopup.jsx), user toggles between "Sign Up" or "Login" and enters `name`, `email`, and `password`.
3. **API Request:** Submits to `/api/user/register` or `/api/user/login`.
4. **Backend Processing:**
   * In [userController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/userController.js), the backend checks email validity and checks if the user exists.
   * If registering: hashes password using `bcrypt` and creates a `userModel` record.
   * If logging in: verifies password via `bcrypt.compare`.
   * Signs a JWT token containing `{ id: user._id }`.
5. **Token Storage:** Frontend receives `{ success: true, token }`, updates `token` in [StoreContext.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/context/StoreContext.jsx), and saves it to `localStorage.setItem("token", token)`.
6. **Cart Restored:** `StoreContext` invokes `loadCartData(token)`, fetching any previously saved cart items from MongoDB via `POST /api/cart/get`.

---

### Workflow 2: Menu Browsing & Filtering Flow
1. **Initial Mount:** When the client visits `/`, [StoreContext.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/context/StoreContext.jsx) calls `GET /api/food/list`.
2. **Database Query:** In [foodController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/foodController.js), `foodModel.find({})` fetches all available dishes and returns them as a JSON list.
3. **Category Selection:** In [Home.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/pages/Home/Home.jsx), the user clicks a category in [ExploreMenu.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/components/ExploreMenu/ExploreMenu.jsx) (e.g., "Salad" or "Rolls").
4. **Filter Display:** [FoodDisplay.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/components/FoodDisplay/FoodDisplay.jsx) filters `food_list` where `item.category === category || category === "All"`.
5. **Item Interaction:** Each dish in [FoodItem.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/components/FoodItem/FoodItem.jsx) offers interactive controls:
   * Click currency to switch between USD and converted INR.
   * Click "3D View" to toggle the spinning dish preview.
   * Click "+" to add to cart.

---

### Workflow 3: Shopping Cart & Database Synchronization Flow
1. **Add to Cart:** User clicks "+" on a dish card in [FoodItem.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/components/FoodItem/FoodItem.jsx).
2. **Context Update:** `addToCart(itemId)` in [StoreContext.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/context/StoreContext.jsx) increments `cartItems[itemId]` in local state immediately for a fast, responsive UI.
3. **Server Sync:**
   * If the user is logged in (`token` exists), an HTTP request is dispatched:
     `axios.post("/api/cart/add", { itemId }, { headers: { token } })`.
   * [auth.js](file:///d:/android%20Computer/Food_Delivery/backend/middleware/auth.js) validates the token and sets `req.body.userId`.
   * [cartController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/cartController.js) retrieves the user's `cartData` from MongoDB, increments the item count, and persists it via `userModel.findByIdAndUpdate`.
4. **Remove from Cart:** Decrementing items triggers `removeFromCart(itemId)`, calling `/api/cart/remove` on the backend with identical verification.

---

### Workflow 4: Checkout, Stripe Payment & Verification Flow
1. **Review Cart:** User navigates to `/cart`, views item totals, delivery charges, and clicks "Proceed to Checkout".
2. **Delivery Information:** In [PlaceOrder.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/pages/PlaceOrder/PlaceOrder.jsx), user fills out their address and clicks "PROCEED TO PAYMENT".
3. **Order Preparation:** The frontend compiles `items` array with quantities and shipping `address`, then sends `POST /api/order/place` with the JWT token.
4. **Order Creation & Stripe Session:**
   * [orderController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/orderController.js) creates a new `orderModel` record with `payment: false`.
   * Resets the user's `cartData: {}` in MongoDB.
   * Maps ordered items into Stripe `line_items` (with INR conversion).
   * Creates a Stripe Checkout Session with:
     * `success_url: /verify?success=true&orderId=<newOrderId>`
     * `cancel_url: /verify?success=false&orderId=<newOrderId>`
   * Returns `{ success: true, session_url: session.url }`.
5. **Stripe Redirect:** The browser redirects to Stripe's secure payment checkout page.
6. **Payment Verification:**
   * Upon completing or cancelling payment, Stripe redirects back to [Verify.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/pages/Verify/Verify.jsx).
   * `Verify.jsx` extracts `orderId` and `success` from query parameters and sends `POST /api/order/verify`.
   * In [orderController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/orderController.js), if `success === "true"`, the order is updated to `payment: true`.
   * User is redirected to `/myorders`.

---

### Workflow 5: Customer Order History & Tracking Flow
1. **Access History:** User clicks "Orders" from their profile dropdown in the navbar, navigating to `/myorders`.
2. **Fetch Customer Orders:** [MyOrders.jsx](file:///d:/android%20Computer/Food_Delivery/frontend/src/pages/MyOrders/MyOrders.jsx) sends `POST /api/order/userorders` with the user's JWT token in headers.
3. **Filter by User ID:** [orderController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/orderController.js) decodes the user ID and runs `orderModel.find({ userId })`.
4. **Order Display:** Orders appear showing items purchased, total amount, order date, and an active status dot:
   * `Food Processing` (Orange/Yellow)
   * `Out for delivery` (Blue)
   * `Delivered` (Green)
5. **Real-time Tracking:** Clicking "Track Order" re-runs `fetchOrders()` to immediately refresh the latest status updated by the kitchen or admin.

---

### Workflow 6: Admin Dish & Order Management Flow
1. **Adding Dishes:**
   * Admin enters title, category, description, price, and selects an image in [Add.jsx](file:///d:/android%20Computer/Food_Delivery/admin/src/pages/Add/Add.jsx).
   * Posts `FormData` to `/api/food/add`.
   * [foodRoute.js](file:///d:/android%20Computer/Food_Delivery/backend/routes/foodRoute.js) uses Multer's `diskStorage` to save the file with a timestamped name in `backend/uploads/`.
   * [foodController.js](file:///d:/android%20Computer/Food_Delivery/backend/controllers/foodController.js) inserts a new `foodModel` into MongoDB.
2. **Listing & Deleting Dishes:**
   * Admin navigates to `/list` in [List.jsx](file:///d:/android%20Computer/Food_Delivery/admin/src/pages/List/List.jsx).
   * Calls `GET /api/food/list` to populate the table.
   * Clicking the "X" button calls `POST /api/food/remove`. The backend deletes the image file from the disk via `fs.unlink()` and deletes the document from MongoDB.
3. **Dispatching Orders & Updating Status:**
   * Admin views `/orders` in [Orders.jsx](file:///d:/android%20Computer/Food_Delivery/admin/src/pages/Orders/Orders.jsx).
   * Backend fetches all orders using `GET /api/order/list`.
   * When kitchen staff or admin changes the status dropdown (`Food Processing` ➔ `Out for delivery` ➔ `Delivered`), [Orders.jsx](file:///d:/android%20Computer/Food_Delivery/admin/src/pages/Orders/Orders.jsx) dispatches `POST /api/order/status` with `{ orderId, status }`.
   * The database record updates immediately, reflecting on the customer's "My Orders" tracking page upon refresh.

---

## 6. Summary of API Endpoints

| Method | Endpoint | Protection | Handler | Description |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/api/user/register` | Public | `registerUser` | Validates, hashes password, saves user, returns JWT |
| **POST** | `/api/user/login` | Public | `loginUser` | Authenticates email & password, returns JWT |
| **GET** | `/api/food/list` | Public | `listFood` | Returns all food dishes |
| **POST** | `/api/food/add` | Public / Admin | `addFood` | Multer uploads image, saves dish metadata |
| **POST** | `/api/food/remove` | Public / Admin | `removeFood` | Deletes uploaded image and removes food document |
| **POST** | `/api/cart/add` | JWT Required | `addToCart` | Adds / increments item in user's `cartData` |
| **POST** | `/api/cart/remove` | JWT Required | `removeFromCart` | Decrements item in user's `cartData` |
| **POST** | `/api/cart/get` | JWT Required | `getCart` | Retrieves saved cart items for authenticated user |
| **POST** | `/api/order/place` | JWT Required | `placeOrder` | Saves order, clears cart, creates Stripe session |
| **POST** | `/api/order/verify` | Public | `verifyOrder` | Updates order payment status after Stripe checkout |
| **POST** | `/api/order/userorders`| JWT Required | `userOrders` | Retrieves all orders belonging to authenticated user |
| **GET** | `/api/order/list` | Public / Admin | `listOrders` | Returns all customer orders for admin dashboard |
| **POST** | `/api/order/status` | Public / Admin | `updateStatus` | Updates order stage (`Food Processing`, `Out for delivery`, `Delivered`) |
