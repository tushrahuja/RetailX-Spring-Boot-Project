# 🛒 RetailX - E-Commerce Spring Boot REST API Project

A full-stack **E-Commerce Application** with a robust Spring Boot backend demonstrating complete CRUD operations, JWT authentication, and role-based access control.

> ⚠️ **Frontend Disclaimer:** The React frontend is included for demonstration purposes only. Product images are placeholders and do not represent actual products. The primary focus of this project is the **backend implementation**.

---

## 🛠 Tech Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 17 | Programming Language |
| Spring Boot | 4.0.1 | Application Framework |
| Spring Security | - | Authentication & Authorization |
| Spring Data JPA | - | ORM & Database Operations |
| MySQL | 8.x | Relational Database |
| JWT (jjwt) | 0.11.5 | Token-based Authentication |
| Lombok | - | Boilerplate Code Reduction |
| Maven | - | Build & Dependency Management |

### Frontend (Demo Only)
| Technology | Purpose |
|------------|---------|
| React 18 | UI Library |
| Vite | Build Tool |
| Axios | HTTP Client |
| React Router | Navigation |

---

## 🏗 Project Architecture

```
Backend: src/main/java/com/example/onlineshop/
├── controller/     → REST API endpoints
├── model/          → JPA Entity classes
├── repository/     → Data access layer
├── service/        → Business logic layer
└── security/       → JWT & Spring Security config

Frontend: onlineshop-ui/src/
├── pages/          → React page components
├── components/     → Reusable UI components
├── api/            → Axios configuration
└── auth/           → Authentication utilities
```

---

## 💾 Database Entities

| Entity | Description | Relationships |
|--------|-------------|---------------|
| **User** | Stores user info (name, email, password, role) | One-to-One with Cart |
| **Product** | Product details (name, description, price, stock) | Many-to-One with CartItem |
| **Cart** | User's shopping cart | One-to-Many with CartItem |
| **CartItem** | Links products to cart with quantity | Many-to-One with Cart & Product |

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | User login (returns JWT) | Public |

### Products - Full CRUD
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/products` | **CREATE** - Add new product | ADMIN |
| GET | `/api/products` | **READ** - Get all products | Authenticated |
| GET | `/api/products/{id}` | **READ** - Get product by ID | Authenticated |
| PUT | `/api/products/{id}` | **UPDATE** - Modify product | ADMIN |
| DELETE | `/api/products/{id}` | **DELETE** - Remove product | ADMIN |

### Shopping Cart - Full CRUD
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/cart` | **READ** - View user's cart | CUSTOMER |
| POST | `/api/cart/add/{productId}?quantity=n` | **CREATE** - Add item to cart | CUSTOMER |
| PUT | `/api/cart/update/{productId}?quantity=n` | **UPDATE** - Change quantity | CUSTOMER |
| DELETE | `/api/cart/remove/{productId}` | **DELETE** - Remove item | CUSTOMER |
| DELETE | `/api/cart/clear` | **DELETE** - Empty cart | CUSTOMER |

---

## 🔐 Security Features

- **JWT Authentication** - Stateless token-based auth (1 hour expiry)
- **BCrypt Password Hashing** - Secure password storage
- **Role-Based Access Control**
  - `ADMIN` - Full product management
  - `CUSTOMER` - Browse products & manage cart
- **Protected Routes** - All endpoints except auth require valid JWT
- **CORS Configured** - Frontend integration ready

---

## 📝 CRUD Operations Summary

### Product Management (Admin)
| Operation | Description |
|-----------|-------------|
| **Create** | Admin adds new products with name, description, price, stock |
| **Read** | All users can view product listings and details |
| **Update** | Admin modifies existing product information |
| **Delete** | Admin removes products from catalog |

### Cart Management (Customer)
| Operation | Description |
|-----------|-------------|
| **Create** | Add products to cart with specified quantity |
| **Read** | View all items in user's cart |
| **Update** | Modify quantity of items in cart |
| **Delete** | Remove individual items or clear entire cart |

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Maven 3.8+
- MySQL 8.x
- Node.js 18+ (for frontend)

### Backend Setup
1. Create MySQL database: `onlineshop_db`
2. Update `application.properties` with your database credentials
3. Run: `./mvnw spring-boot:run`
4. API available at: `http://localhost:8080`

### Frontend Setup
1. Navigate to: `cd onlineshop-ui`
2. Install dependencies: `npm install`
3. Run: `npm run dev`
4. UI available at: `http://localhost:5173`

---

## 📊 Key Features

| Feature | Status |
|---------|--------|
| User Registration & Login | ✅ |
| JWT Token Authentication | ✅ |
| Role-Based Authorization | ✅ |
| Product CRUD Operations | ✅ |
| Shopping Cart CRUD Operations | ✅ |
| JPA Entity Relationships | ✅ |
| Service Layer Pattern | ✅ |
| RESTful API Design | ✅ |

---

## 📁 Frontend Pages

| Page | Route | Description |
|------|-------|-------------|
| Login | `/` | User authentication |
| Register | `/register` | New user signup |
| Products | `/products` | Browse all products |
| Cart | `/cart` | View shopping cart |
| Admin Dashboard | `/admin` | Admin product management |
| Add Product | `/admin/add-product` | Create new product |

---

## 👨‍💻 About

This project demonstrates a complete Spring Boot REST API implementation with proper layered architecture, security best practices, and full CRUD functionality for an e-commerce use case.
