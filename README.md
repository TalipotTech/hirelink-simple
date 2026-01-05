# 🏠 HireLink Simple Booking System

A **beginner-friendly** full-stack application demonstrating CRUD operations with **Spring Boot** and **React**.

> **Perfect for:** Students learning web development, academic projects, understanding REST APIs

---

## 📋 What This Project Demonstrates

| Concept | Technology | What You'll Learn |
|---------|------------|-------------------|
| Backend API | Spring Boot 3.x | REST endpoints, Services, Repositories |
| Database | MySQL + JPA | Entity mapping, CRUD operations |
| Frontend | React 18 | Components, State, API calls |
| Full Stack | Both | How frontend talks to backend |

---

## 🛠️ Prerequisites

Before starting, install these on your computer:

| Software | Version | Download Link |
|----------|---------|---------------|
| Java JDK | 17 | [adoptium.net](https://adoptium.net/) |
| Maven | 3.9+ | [maven.apache.org](https://maven.apache.org/download.cgi) |
| Node.js | 20.x | [nodejs.org](https://nodejs.org/) |
| MySQL | 8.0 | [mysql.com](https://dev.mysql.com/downloads/mysql/) |

### Verify Installation
```bash
java -version      # Should show: openjdk version "17.x.x"
mvn -version       # Should show: Apache Maven 3.9.x
node -version      # Should show: v20.x.x
mysql --version    # Should show: mysql Ver 8.0.x
```

---

## 🚀 Quick Start Guide

### Step 1: Setup Database

Open MySQL command line or MySQL Workbench:

```sql
-- Create the database
CREATE DATABASE hirelink_simple;

-- Verify it was created
SHOW DATABASES;
```

### Step 2: Configure Database Connection

Edit `backend/src/main/resources/application.properties`:

```properties
# Change 'root' and 'password' to YOUR MySQL credentials
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD_HERE
```

### Step 3: Start Backend Server

```bash
# Navigate to backend folder
cd backend

# Build and run (this will take 1-2 minutes first time)
mvn spring-boot:run
```

**Wait for this message:**
```
========================================
  HireLink Booking System Started!
  API URL: http://localhost:8080/api
========================================
```

### Step 4: Start Frontend Server

Open a **new terminal** (keep backend running):

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

**You'll see:**
```
  VITE v5.0.12  ready in 500 ms

  ➜  Local:   http://localhost:3000/
```

### Step 5: Open the Application

🎉 **Open your browser and go to: http://localhost:3000**

---

## 📁 Project Structure Explained

```
hirelink-simple/
│
├── backend/                         # SPRING BOOT APPLICATION
│   ├── src/main/java/com/hirelink/
│   │   ├── HirelinkApplication.java    # Main entry point
│   │   ├── entity/                     # Database tables (Java classes)
│   │   │   ├── User.java               # Users table
│   │   │   ├── ServiceItem.java        # Services table
│   │   │   └── Booking.java            # Bookings table
│   │   ├── repository/                 # Database operations
│   │   │   └── BookingRepository.java  # Booking queries
│   │   ├── service/                    # Business logic
│   │   │   └── BookingService.java     # Booking operations
│   │   ├── controller/                 # API endpoints
│   │   │   └── BookingController.java  # REST API
│   │   ├── dto/                        # Data transfer objects
│   │   │   └── BookingDTO.java         # Request/Response models
│   │   └── config/                     # Configuration
│   │       └── GlobalExceptionHandler.java
│   │
│   ├── src/main/resources/
│   │   └── application.properties      # App configuration
│   │
│   └── pom.xml                         # Maven dependencies
│
├── frontend/                        # REACT APPLICATION
│   ├── src/
│   │   ├── main.jsx                    # React entry point
│   │   ├── App.jsx                     # Main component (UI)
│   │   └── services/
│   │       └── api.js                  # API call functions
│   │
│   ├── index.html                      # HTML template
│   ├── package.json                    # NPM dependencies
│   └── vite.config.js                  # Vite configuration
│
├── docs/                            # DOCUMENTATION
│   └── HireLink_StepByStep_Guide.docx  # Detailed guide
│
└── README.md                        # This file
```

---

## 🔄 Understanding CRUD Operations

CRUD = **C**reate, **R**ead, **U**pdate, **D**elete

| Operation | HTTP Method | Endpoint | Description |
|-----------|-------------|----------|-------------|
| **C**reate | `POST` | `/api/bookings` | Add new booking |
| **R**ead | `GET` | `/api/bookings` | Get all bookings |
| **R**ead | `GET` | `/api/bookings/{id}` | Get one booking |
| **U**pdate | `PUT` | `/api/bookings/{id}` | Update booking |
| **U**pdate | `PATCH` | `/api/bookings/{id}/status` | Update status only |
| **D**elete | `DELETE` | `/api/bookings/{id}` | Remove booking |

---

## 🧪 Testing the API (Without Frontend)

You can test the API directly using your browser or tools like Postman:

### Get All Bookings
```
GET http://localhost:8080/api/bookings
```

### Get All Users
```
GET http://localhost:8080/api/users
```

### Get All Services
```
GET http://localhost:8080/api/services
```

### Create a Booking (use Postman or similar)
```
POST http://localhost:8080/api/bookings
Content-Type: application/json

{
    "customerId": 1,
    "providerId": 4,
    "serviceId": 1,
    "scheduledDate": "2026-01-20",
    "scheduledTime": "10:00",
    "serviceAddress": "123 Main Street, Chennai",
    "pincode": "600001",
    "description": "Fix the ceiling fan"
}
```

---

## 📊 Sample Data

The application automatically creates sample data on first run:

### Users (ID 1-6)
| ID | Name | Type | Email |
|----|------|------|-------|
| 1 | Rahul Sharma | CUSTOMER | rahul@example.com |
| 2 | Priya Patel | CUSTOMER | priya@example.com |
| 3 | Amit Kumar | CUSTOMER | amit@example.com |
| 4 | Ramesh Electrician | PROVIDER | ramesh@provider.com |
| 5 | Suresh Plumber | PROVIDER | suresh@provider.com |
| 6 | Mahesh Carpenter | PROVIDER | mahesh@provider.com |

### Services (ID 1-6)
| ID | Name | Category | Price |
|----|------|----------|-------|
| 1 | Fan Installation | Electrical | ₹300 |
| 2 | Switch Board Repair | Electrical | ₹250 |
| 3 | Pipe Leak Repair | Plumbing | ₹400 |
| 4 | Drain Cleaning | Plumbing | ₹350 |
| 5 | Door Repair | Carpentry | ₹500 |
| 6 | Furniture Assembly | Carpentry | ₹600 |

---

## ❗ Common Issues & Solutions

### Issue: "Connection refused" error
**Solution:** Make sure MySQL is running
```bash
# Windows
net start mysql

# Mac/Linux
sudo service mysql start
```

### Issue: "Access denied for user 'root'"
**Solution:** Check your password in `application.properties`

### Issue: Backend won't start
**Solution:** Check if port 8080 is already in use
```bash
# Find what's using port 8080
# Windows
netstat -ano | findstr :8080

# Mac/Linux
lsof -i :8080
```

### Issue: Frontend can't connect to backend
**Solution:** Make sure backend is running first, then start frontend

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

---

## 📚 Learning Resources

- [Spring Boot Documentation](https://docs.spring.io/spring-boot/docs/current/reference/htmlsingle/)
- [React Documentation](https://react.dev/)
- [Spring Data JPA Guide](https://spring.io/guides/gs/accessing-data-jpa/)
- [REST API Tutorial](https://restfulapi.net/)

---

## 📝 Key Files to Study

Start with these files in order:

1. **`backend/src/main/java/com/hirelink/entity/Booking.java`**
   - Learn how Java classes map to database tables

2. **`backend/src/main/java/com/hirelink/repository/BookingRepository.java`**
   - Learn how to query the database

3. **`backend/src/main/java/com/hirelink/service/BookingService.java`**
   - Learn business logic and transactions

4. **`backend/src/main/java/com/hirelink/controller/BookingController.java`**
   - Learn how to create REST APIs

5. **`frontend/src/services/api.js`**
   - Learn how to call APIs from frontend

6. **`frontend/src/App.jsx`**
   - Learn React components and state management

---

## 🎓 For Your Academic Project

This project demonstrates:

✅ Three-tier architecture (Presentation → Business → Data)  
✅ RESTful API design  
✅ Database relationships (Many-to-One)  
✅ Input validation  
✅ Error handling  
✅ CRUD operations  
✅ React hooks (useState, useEffect)  
✅ Axios for HTTP requests  

---

**Happy Learning! 🚀**

*If you have questions, refer to the detailed guide in `docs/HireLink_StepByStep_Guide.docx`*
