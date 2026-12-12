# Loan EMI Calculator (React + Node.js + Express)

A full-stack Loan EMI Calculator that allows users to calculate Monthly EMI, Total Interest Payable, and Total Repayment Amount based on loan amount, annual interest rate, and tenure.

## Features

- Calculate Monthly EMI using the standard loan amortization formula
- Calculate Total Interest Payable
- Calculate Total Repayment Amount
- Input validation and error handling
- Responsive user interface
- REST API for EMI calculations
- Clean separation of frontend and backend logic

## Tech Stack

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- CORS

## Project Structure

```text
credit_samadhan_emi-calculator-backend

├── Career_Samadhan_frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── controllers/
├── routes/
├── utils/
├── server.js
├── package.json
└── README.md
```

## API Endpoint

### Calculate EMI

**POST**

```http
/api/emi/calculate
```

### Request Body

```json
{
  "amount": 500000,
  "rate": 10,
  "tenure": 60
}
```

### Response

```json
{
  "emi": 10623.52,
  "totalInterest": 137411.20,
  "totalPayment": 637411.20
}
```

## Local Setup

### Clone Repository

```bash
git clone https://github.com/iiambhanu2001/credit_samadhan_emi-calculator-backend.git
```

### Backend Setup

```bash
npm install
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend Setup

```bash
cd Career_Samadhan_frontend

npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Validation Rules

- Loan Amount must be greater than 0
- Interest Rate cannot be negative
- Tenure must be greater than 0

## Live Links

### Frontend

https://credit-samadhan-emi-calculator-back.vercel.app/

### Backend

https://career-samadhan-emi-calculator-backend-1.onrender.com

## Author

Bhanu

GitHub:
https://github.com/iiambhanu2001/credit_samadhan_emi-calculator-backend

---

This project was created as part of a technical assessment to demonstrate frontend and backend development skills, API design, validation handling, and full-stack application architecture.
