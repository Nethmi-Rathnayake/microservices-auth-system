# 🔐 Microservices Authentication System

A complete, production-ready authentication system built with **Microservices Architecture**, featuring JWT authentication, user management, and API Gateway.

## 📋 Table of Contents

* Architecture
* Technologies Used
* Project Structure
* Prerequisites
* Installation
* Running the Application
* API Documentation
* Testing with Postman
* Troubleshooting
* Environment Variables
* Contributing
* License

---

## 🏗 Architecture

```
Frontend (React) - Port 3000
        │
        ▼
API Gateway - Port 5000
        │
   ┌────┴────┐
   ▼         ▼
Auth Service   User Service
Port 3001      Port 3002
   │             │
   ▼             ▼
MySQL DB       MySQL DB
auth_db        user_db
```

---

## 🛠 Technologies Used

### Frontend

* React 18
* React Router DOM
* Axios
* React Hot Toast
* CSS

### Backend

* Node.js
* Express.js
* MySQL
* Sequelize
* JWT
* bcryptjs

### Microservices

* Auth Service (3001)
* User Service (3002)
* API Gateway (5000)

---

## 📁 Project Structure

```
microservices-auth-app/
├── frontend/
├── backend/
│   ├── api-gateway/
│   ├── auth-service/
│   └── user-service/
├── database/
└── README.md
```

---

## 📋 Prerequisites

* Node.js (v14+)
* npm
* MySQL (port 3307)

---

## 🚀 Installation

### Clone Repo

```
git clone https://github.com/yourusername/microservices-auth-app.git
cd microservices-auth-app
```

### Setup Database

```
mysql -u root -P 3307

CREATE DATABASE auth_db;
CREATE DATABASE user_db;
```

### Install Backend

```
cd backend/auth-service && npm install
cd ../user-service && npm install
cd ../api-gateway && npm install
```

### Install Frontend

```
cd frontend
npm install
```

---

## 🏃 Running the App

Run in separate terminals:

```
# User Service
cd backend/user-service
npm run dev

# Auth Service
cd backend/auth-service
npm run dev

# API Gateway
cd backend/api-gateway
npm run dev

# Frontend
cd frontend
npm start
```

---

## 📚 API

Base URL:

```
http://localhost:5000/api
```

### Auth

```
POST /auth/register
POST /auth/login
GET  /auth/verify
```

### Users

```
POST /users/profile
GET  /users/:id
PUT  /users/profile
GET  /users
```

---

## 🧪 Postman Example

Register:

```
POST /auth/register
{
 "name": "Test",
 "email": "test@mail.com",
 "password": "123456"
}
```

---

## 🔧 Troubleshooting

### Port in Use

```
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### Reinstall Packages

```
rm -rf node_modules
npm install
```

---

## 🔐 Environment Variables

### Auth Service

```
PORT=3001
DB_NAME=auth_db
JWT_SECRET=secret
```

### User Service

```
PORT=3002
DB_NAME=user_db
```

### API Gateway

```
PORT=5000
```

### Frontend

```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🎯 Features

* User Register & Login
* JWT Authentication
* Protected Routes
* Microservices Architecture
* API Gateway
* MySQL + Sequelize

---

## 🔒 Security

* JWT Auth
* Password Hashing
* CORS
* Rate Limiting

---

## 📈 Future

* 2FA
* Email Verification
* Docker
* CI/CD

---

## 🤝 Contributing

```
git checkout -b feature/new-feature
git commit -m "add feature"
git push
```

---

## 📝 License

MIT License

---

## 👨‍💻 Author

Nethmi Rathnayake  
GitHub: https://github.com/Nethmi-Rathnayake  

---

⭐ Star this repo if helpful!
