# Online Printing Service 🖨️

A modern, full-stack web application for an online printing service. This platform allows users to upload PDF files, automatically calculate printing costs based on page count and options, and maintain a history of placed orders.

## 🚀 Features

- **PDF Analysis**: Automatically detects the number of pages in uploaded PDF files using `pdf.js`.
- **Dynamic Pricing**: Real-time price calculation based on:
  - Number of pages.
  - Print type (Black & White vs. Color).
  - Number of copies.
- **Order Management**: Save order details to a local MongoDB database and view a history of all orders.
- **Modern UI**: A clean, responsive design with glassmorphism effects and smooth transitions.
- **Local Database Support**: Configured to work with MongoDB Community Edition.

## 🛠️ Tech Stack

- **Frontend**: HTML5, Vanilla CSS, JavaScript (ES6+), PDF.js (for client-side PDF processing).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (via Mongoose ODM).
- **Environment Management**: dotenv.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB Community Edition](https://www.mongodb.com/try/download/community) (running locally)

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd pro
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Configuration**:
   Create a `.env` file in the root directory (or update the existing one):
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/print_service
   ```

4. **Start the server**:
   ```bash
   npm start
   ```

5. **Access the application**:
   Open your browser and navigate to `http://localhost:3000`.

## 📁 Project Structure

```text
pro/
├── models/         # Database models (Mongoose)
│   └── Order.js    # Order schema definition
├── public/         # Frontend assets
│   ├── index.html  # Main UI
│   ├── style.css   # Styling (Custom CSS)
│   └── script.js   # Frontend logic & PDF processing
├── .env            # Environment variables
├── package.json    # Project dependencies & scripts
├── server.js       # Express server & API routes
└── README.md       # Project documentation
```

## 🛣️ API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/orders` | Fetch all orders from the database. |
| `POST` | `/api/orders` | Save a new order to the database. |

## ⚖️ Pricing Logic

- **Black & White**: ₹2 per page.
- **Color**: ₹5 per page.
- **Total Price Formula**: `(Pages * Copies * Price per Page)`

## 📄 License

This project is licensed under the ISC License.
