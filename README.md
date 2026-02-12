# 📊 Tracker — Financial Intelligence & Portfolio Analysis Platform

## Overview

**Tracker** is a full-stack financial analysis platform designed to help investors make informed decisions using **structured financial data rather than short-term news or analyst sentiment**.

The application provides secure user authentication, personalised portfolio management, and in-depth company financial analysis through an interactive web interface.

Tracker focuses on **raw financial fundamentals**, enabling users to evaluate companies objectively using financial statements, historical data, and regulatory filings.

---

## 🚀 Key Features

### 🔐 Secure User System

* User registration and authentication
* Protected personal portfolio storage
* Persistent data saved to database

### 💼 Portfolio Management

* Add and remove stocks from your portfolio
* Persisted user-specific stock tracking
* Quick access to favourite companies

### 📈 Financial Analysis Dashboard

* Income statements
* Balance sheets
* Cash flow statements
* Historical dividend trends
* Key financial metrics and ratios
* Peer company comparison

### 📄 Financial Documents

* Access official financial filings (e.g., 10-K reports)
* Structured data presentation for easy analysis

### 💬 Community Interaction

* User comment system on stocks
* Persistent comments tied to user accounts

### 📊 Data-Driven Investing

* No news feeds
* No analyst opinions
* Pure fundamental financial data

---

## 🧱 Tech Stack

### Frontend

* React (TypeScript)
* Tailwind CSS
* Recharts (data visualisation)
* React Router
* React Hook Form + Yup validation

### Backend

* ASP.NET / C#
* RESTful API architecture
* Entity Framework
* Authentication & authorisation

### Database

* SQL Server
* Relational data modelling
* Persistent user and portfolio storage

### External Data Sources

* Financial market APIs
* Company financial statements
* Regulatory filings

---

## 🏗 Architecture

```
Client (React)
    ↓
REST API (ASP.NET / C#)
    ↓
Business Logic Layer
    ↓
SQL Database
```

The system follows a **layered architecture** with clear separation between UI, API, business logic, and data persistence.

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <repository-url>
cd tracker
```

### 2️⃣ Backend Setup

```bash
cd backend
dotnet restore
dotnet run
```

Ensure SQL Server connection string is configured in:

```
appsettings.json
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

App runs at:

```
http://localhost:3000
```

Backend runs at:

```
http://localhost:5167
```

---

## 🧪 Testing

Run frontend tests:

```bash
npm test
```

Includes component testing and performance monitoring (web vitals).

---

## 📸 Core User Flow

1. Register or log in
2. Create personal stock portfolio
3. Select a company
4. Analyse financial statements and metrics
5. Review filings and dividend history
6. Compare with peer companies
7. Leave or view comments

---

## 🎯 Project Goals

* Encourage long-term fundamental investing
* Provide structured financial intelligence
* Remove noise from financial decision-making
* Deliver secure personalised investment tracking
* Build scalable full-stack financial platform

---

## 📚 Learning Outcomes

This project demonstrates:

* Full-stack application development
* REST API design and integration
* Authentication and secure data handling
* Financial data modelling
* State management in React
* Data visualisation techniques
* Database schema design
* Clean architecture implementation

---

## 🔮 Future Improvements

* Real-time market data streaming
* Advanced financial ratio screening
* Portfolio performance analytics
* Role-based permissions
* Cloud deployment
* Machine learning valuation models

---

## 👤 Author

Developed as a full-stack financial analysis platform focused on data-driven investing and scalable system design.

---

## 📄 License

This project is for educational and portfolio purposes.
