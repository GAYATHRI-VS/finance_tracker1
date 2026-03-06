# FinTrack — MERN Personal Finance Tracker

A full-stack personal finance application built with MongoDB, Express, React, and Node.js. Track income and expenses, visualize spending by category, and manage your financial data securely.

---

## ✨ Features

- **Authentication** — JWT + Bcrypt signup/login with protected routes
- **Dashboard** — Real-time balance, income, and expense summary cards
- **Transactions** — Full CRUD with category, amount, date, type, and notes
- **Charts** — Interactive doughnut chart of spending categories via Chart.js
- **Filtering** — Filter transactions by type and category
- **Responsive** — Mobile-first design with sidebar navigation
- **Secure** — Token-based auth, input validation, password hashing

---

## 🗂 Project Structure

```
finance-tracker/
├── client/                     # React frontend (CRA + Tailwind)
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Layout.js        # Sidebar + main layout
│       │   ├── StatCard.js      # Summary metric cards
│       │   ├── SpendingChart.js # Chart.js doughnut chart
│       │   ├── TransactionForm.js # Add/edit modal form
│       │   └── TransactionList.js # Transaction rows
│       ├── context/
│       │   ├── AuthContext.js   # Auth state + login/logout
│       │   └── TransactionContext.js # Transaction CRUD state
│       ├── pages/
│       │   ├── LoginPage.js
│       │   ├── RegisterPage.js
│       │   ├── DashboardPage.js
│       │   └── TransactionsPage.js
│       ├── utils/
│       │   ├── api.js           # Axios instance + endpoints
│       │   └── helpers.js       # formatCurrency, categories, colors
│       ├── App.js               # Routes + guards
│       └── index.css            # Tailwind + custom styles
│
├── server/                     # Express backend
│   ├── controllers/
│   │   ├── authController.js   # register, login, getMe
│   │   └── transactionController.js # CRUD + chart data
│   ├── middleware/
│   │   └── auth.js             # JWT verification middleware
│   ├── models/
│   │   ├── User.js             # Mongoose user schema
│   │   └── Transaction.js      # Mongoose transaction schema
│   ├── routes/
│   │   ├── auth.js             # /api/auth/*
│   │   └── transactions.js     # /api/transactions/*
│   ├── .env.example
│   └── index.js                # Express app entry point
│
├── .gitignore
├── package.json                # Root scripts (concurrently)
└── README.md
```

---

## ⚙️ Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **MongoDB** — local installation OR a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

---

## 🚀 Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/finance-tracker.git
cd finance-tracker
```

### 2. Install all dependencies

```bash
npm run install:all
```

This installs dependencies in the root, `/server`, and `/client` directories.

### 3. Configure server environment variables

```bash
cd server
cp .env.example .env
```

Open `server/.env` and fill in your values:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB (choose one)
MONGO_URI=mongodb://localhost:27017/finance-tracker
# MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/finance-tracker

# JWT (use a long random string — at least 32 chars)
JWT_SECRET=replace_this_with_a_secure_random_string_min_32_chars
JWT_EXPIRES_IN=7d

# CORS — your React dev server URL
CLIENT_URL=http://localhost:3000
```

> **Generating a secure JWT_SECRET:**
> ```bash
> node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
> ```

### 4. Configure client environment variables (optional)

```bash
cd ../client
cp .env.example .env
```

The default CRA proxy (`"proxy": "http://localhost:5000"` in `package.json`) handles API calls automatically in development — no changes needed unless you customize the port.

### 5. Start the development servers

From the **project root**:

```bash
npm run dev
```

This starts both servers concurrently:
- **Backend:** `http://localhost:5000`
- **Frontend:** `http://localhost:3000`

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Reference

### Auth Routes (`/api/auth`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Get current user |

### Transaction Routes (`/api/transactions`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/transactions` | Yes | Get all transactions (supports `?type=&category=&page=&limit=`) |
| POST | `/api/transactions` | Yes | Create transaction |
| PUT | `/api/transactions/:id` | Yes | Update transaction |
| DELETE | `/api/transactions/:id` | Yes | Delete transaction |
| GET | `/api/transactions/charts` | Yes | Spending breakdown by category |

### Transaction Object

```json
{
  "title": "Grocery run",
  "amount": 85.50,
  "type": "expense",
  "category": "Food & Dining",
  "date": "2024-01-15",
  "notes": "Weekly groceries"
}
```

### Available Categories

**Expenses:** Housing, Food & Dining, Transportation, Healthcare, Entertainment, Shopping, Education, Other  
**Income:** Salary, Freelance, Investment

---

## 🏗 Production Build

### Build the React client

```bash
npm run build
```

This creates an optimized `client/build/` directory.

### Serve with Express (optional)

Add this to `server/index.js` for serving the static build:

```js
const path = require('path');

// After your API routes:
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  app.get('*', (req, res) =>
    res.sendFile(path.resolve(__dirname, '../client/build', 'index.html'))
  );
}
```

### Environment for production

```env
NODE_ENV=production
MONGO_URI=mongodb+srv://...   # Use Atlas URI
JWT_SECRET=<long-secure-secret>
CLIENT_URL=https://yourdomain.com
```

---

## ☁️ Deployment

### Backend — Railway / Render / Fly.io

1. Push your code to GitHub
2. Connect your repo to Railway/Render
3. Set root directory to `server/`
4. Add all environment variables from `.env.example`
5. Set start command: `node index.js`

### Frontend — Vercel / Netlify

1. Connect your GitHub repo
2. Set root directory to `client/`
3. Build command: `npm run build`
4. Publish directory: `build`
5. Set `REACT_APP_API_URL` to your deployed backend URL

### Database — MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Add a database user with read/write permissions
3. Whitelist `0.0.0.0/0` (or your server IPs) in Network Access
4. Copy the connection string to `MONGO_URI`

---

## 🛡 Security Features

- Passwords hashed with **bcryptjs** (12 salt rounds)
- **JWT tokens** stored in localStorage, sent via `Authorization: Bearer` header
- Input validation on all routes via **express-validator**
- User-scoped data — users only access their own transactions
- CORS configured to allow only the client origin

---

## 🧪 Running Tests

```bash
cd client
npm test
```

---

## 📄 License

MIT — feel free to use and modify for personal and commercial projects.
