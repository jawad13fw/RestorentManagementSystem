# 🍽️ Restaurant Management System (Backend)

A RESTful backend built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** for managing a restaurant.  
This system handles **Users, Menu Items, Tables, Reservations, Inventory, and Orders** with full CRUD APIs.  

---

## ✨ Features

- 👥 **User Management**: Customer, Staff, and Admin roles
- 📋 **Menu Management**: Add, update, delete menu items
- 🪑 **Table Management**: Manage tables and availability
- 📅 **Reservations**: Customers can reserve tables
- 📦 **Inventory Management**: Track ingredients/items with low stock alerts
- 🧾 **Orders**: Place dine-in orders linked to tables and menu items
- ✅ Full **CRUD operations** for all entities
- 🔗 Relational data using **Mongoose refs**

---

## 🛠️ Tech Stack

- **Node.js** + **Express.js** – Backend framework
- **MongoDB** + **Mongoose** – Database and ODM
- **Postman / Axios** – API testing
- **RESTful API Architecture**

---

## 📂 Project Structure

├── models/
│ ├── user.js
│ ├── menuItem.js
│ ├── table.js
│ ├── reservation.js
│ ├── inventory.js
│ └── order.js
├── routes/
│ ├── users.js
│ ├── menu.js
│ ├── tables.js
│ ├── reservations.js
│ ├── inventory.js
│ └── orders.js
├── server.js
└── README.md


---

## ⚙️ Installation & Setup

1. **Clone repo**
   ```bash
   git clone https://github.com/YOUR_USERNAME/restaurant-backend.git
   cd restaurant-backend
npm install
2. **Setup env**
```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/restaurantdb
```

3. **Run Server**
```bash
npm start
```
