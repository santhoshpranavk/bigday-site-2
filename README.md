# BigDay — Bespoke Wedding Flowers E-Commerce

BigDay is a full-stack wedding flower e-commerce site featuring a bespoke wedding stationery aesthetic, procedural SVG floral artwork, Indian Rupee (`₹`) pricing, a responsive customer storefront, and a password-protected admin portal.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18 or higher.
- **MongoDB**: MongoDB Server installed locally.

### 2. Starting MongoDB on Port 27018
Because port 27017 may be used by another project, BigDay runs MongoDB on port **27018**.

1. Create a data directory for BigDay database if it doesn't exist:
   ```bash
   mkdir data\bigday-db
   ```
2. Start a secondary MongoDB instance on port 27018:
   - **Windows PowerShell**:
     ```powershell
     & "C:\Program Files\MongoDB\Server\8.3\bin\mongod.exe" --port 27018 --dbpath .\data\bigday-db
     ```
   - **Standard CLI / Linux / macOS**:
     ```bash
     mongod --port 27018 --dbpath ./data/bigday-db
     ```

3. **Inspecting Database with MongoDB Compass**:
   Open MongoDB Compass and connect to:
   ```text
   mongodb://localhost:27018
   ```
   You will find the `bigday` database with `products`, `orders`, and `adminusers` collections.

---

### 3. Environment Setup
Copy `.env.example` to `.env` in the root folder or `/server`:
```bash
cp .env.example .env
```
Default `.env` configuration:
```env
MONGO_URI=mongodb://localhost:27018/bigday
PORT=5000
JWT_SECRET=bigday_wedding_secret_jwt_key_2026_change_in_production
```
To swap in MongoDB Atlas later, update `MONGO_URI` in `.env` with your Atlas connection string.

---

### 4. Installation & Running the Application

1. **Install All Dependencies**:
   From the root folder, run:
   ```bash
   npm run install:all
   ```
   *(Or run `npm install` inside `/server` and `/client` manually)*.

2. **Start Dev Servers (Frontend + Backend concurrently)**:
   From the root directory, run:
   ```bash
   npm run dev
   ```
   This launches:
   - Express Backend API: [http://localhost:5000](http://localhost:5000)
   - Vite React Frontend: [http://localhost:5173](http://localhost:5173)

---

## 🔑 Admin Portal Access

- **Admin Login Route**: [http://localhost:5173/admin](http://localhost:5173/admin)
- **Default Credentials**:
  - **Username**: `admin`
  - **Password**: `bigday2026`

*Note: On first server boot, the database is automatically seeded with ~14 realistic wedding flower products and the initial admin user if empty.*

---

## 🎨 Design System Tokens & Aesthetics
- **Paper Background**: `#FAF6ED`
- **Paper Surface Alt**: `#F1ECDF`
- **Ink Text**: `#241F1A` / `#5B5449`
- **Primary Green**: `#2E4034` (Deep Green: `#1E2C24`)
- **Deep Rose Accent**: `#9C5C68`
- **Gold Accent**: `#B08D57`
- **Typography**: Google Fonts **Fraunces** (Serif Display) & **Inter** (Body/UI)
- **Currency**: Indian Rupees (`₹`), whole numbers formatted via `toLocaleString('en-IN')`
