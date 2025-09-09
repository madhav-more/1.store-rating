# 🚀 Role-Based Store Rating Web Application

A modern, full-stack web application built with **Express.js**, **MongoDB**, **React.js**, and **Tailwind CSS** featuring a futuristic 3D animated UI and comprehensive role-based authentication system.

## ✨ Features

### 🔐 Authentication & Authorization
- **Role-Based Access Control** with three distinct roles:
  - 🛡️ **System Administrator**
  - 👤 **Normal User** 
  - 🏪 **Store Owner**
- JWT (JSON Web Token) authentication
- Role toggle switch on login/signup pages
- Secure password requirements (8-16 characters, uppercase + special character)

### 📊 System Administrator Features
- Add new stores, users, and admin users
- Dashboard with comprehensive statistics:
  - Total number of users
  - Total number of stores  
  - Total number of submitted ratings
- User management (view, add, filter by role)
- Store management and oversight
- Advanced filtering capabilities

### 👥 Normal User Features
- Browse and search stores by name/address
- Submit and modify store ratings (1-5 stars)
- View personal rating history
- Update password and profile settings
- Responsive store listing with ratings display

### 🏪 Store Owner Features
- Dedicated dashboard with store analytics
- View all customers who rated the store
- Monitor average store rating
- Rating distribution analytics
- Customer feedback management


## 🛠️ Tech Stack

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Express Validator** - Form validation
- **CORS** - Cross-origin resource sharing

### Frontend  
- **React.js** - User interface library
- **Vite** - Build tool and development server
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Heroicons** - Icon library

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB installation
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd 1.store-rating
```

2. **Setup Backend**
```bash
cd backend
npm install
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install
```

4. **Environment Configuration**
The `.env` file in the backend directory contains:
```env
PORT=4000
MONGODB_URI=mongodb+srv://madhavmore23445_db_user:shyam123@cluster0.c9raukp.mongodb.net/store-rating-app?retryWrites=true&w=majority
CORS_ORIGIN=http://localhost:5174
JWT_SECRET=supersecretkey
```

5. **Start the Application**

**Backend** (Terminal 1):
```bash
cd backend
npm run dev
```

**Frontend** (Terminal 2):
```bash
cd frontend  
npm run dev
```
