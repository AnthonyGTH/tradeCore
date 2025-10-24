# 🚀 TradeCore Full-Stack Setup Instructions

## Prerequisites

Before running the system, you need to install the following:

### 1. Install Ruby and Rails
- Download Ruby from: https://rubyinstaller.org/
- Install Ruby 3.0+ with DevKit
- Open new terminal as administrator
- Run: `gem install rails`
- Run: `gem install bundler`

### 2. Install PostgreSQL
- Download from: https://www.postgresql.org/download/windows/
- Install PostgreSQL 14+
- Create database user and database

### 3. Install Redis
- Download from: https://redis.io/download
- Or use: `choco install redis`

### 4. Install Node.js
- Download from: https://nodejs.org/
- Install Node.js 18+

## Quick Setup

### Option 1: Use Setup Scripts (Recommended)

1. **Setup Backend:**
   ```powershell
   .\setup-backend.ps1
   ```

2. **Setup Frontend (in new terminal):**
   ```powershell
   .\setup-frontend.ps1
   ```

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend
bundle install
rails db:create
rails db:migrate
rails db:seed
rails server
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## System URLs

- **Backend:** http://localhost:3000
- **GraphQL:** http://localhost:3000/graphql
- **Frontend:** http://localhost:5173

## Demo Users

- **Admin:** admin@tradecore.com / password123
- **Manager:** manager@tradecore.com / password123
- **Cashier:** cashier@tradecore.com / password123

## Tech Stack

- **Frontend:** React 18 + TypeScript + Apollo Client + Vite
- **Backend:** Ruby on Rails 7.1 + GraphQL Ruby + PostgreSQL
- **Background Jobs:** Sidekiq + Redis
- **Caching:** Redis (fragment, low-level, query caching)
- **Feature Flags:** Flipper gem
- **Testing:** RSpec (backend), Jest + React Testing Library (frontend)

## Features

### 1. Sales Management (POS System)
- Create sales transactions with multiple line items
- Apply discounts and taxes
- Process payments (cash, card, other)
- Generate receipts
- Sales history and search

### 2. Inventory Management
- Product catalog (CRUD operations)
- Categories and subcategories
- Stock tracking (quantity, low-stock alerts)
- Inventory adjustments
- Supplier management

### 3. Reporting & Analytics
- Sales reports (daily, weekly, monthly)
- Inventory reports (stock levels, movement)
- Revenue analytics
- Export data (CSV, PDF)

### 4. User Management
- Authentication (JWT-based)
- Role-based access control (Admin, Manager, Cashier)
- User activity logs

## Troubleshooting

### Ruby/Rails Issues
- Make sure Ruby is in your PATH
- Run `gem install rails` if Rails is not found
- Run `gem install bundler` if Bundler is not found

### Database Issues
- Make sure PostgreSQL is running
- Check database credentials in `backend/config/database.yml`
- Run `rails db:create` to create database

### Frontend Issues
- Make sure Node.js is installed
- Run `npm install` to install dependencies
- Check if port 5173 is available

## Next Steps

1. Install prerequisites
2. Run backend setup script
3. Run frontend setup script
4. Open http://localhost:5173
5. Login with demo users
6. Explore all features

## Support

If you encounter issues:
1. Check prerequisites are installed
2. Verify all services are running
3. Check console for error messages
4. Review setup logs
