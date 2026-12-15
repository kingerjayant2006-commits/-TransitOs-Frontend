# TransitOS

**Intelligent Transportation and Fleet Management System — Frontend**

TransitOS is a modern logistics, fleet, and operations management web application built with **React 19**, **Vite**, **React Router DOM**, **Context API**, **Recharts**, and **Lucide React**. It provides an end-to-end workspace to manage shipments, vehicles, drivers, operational expenses, notifications, global search, user accounts, and Light/Dark themes.

---

## Table of Contents

- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Application Routes](#application-routes)
- [Local Storage & State Architecture](#local-storage--state-architecture)
- [Deployment](#deployment)

---

## Key Features

### Operations & Fleet Management
- **Overview Dashboard**: Live KPI cards for shipments, vehicles, drivers, and total expenses, paired with interactive `Shipment Trends` (area chart) and `Shipment Status` (donut chart) visualizations, expense category breakdown, recent shipments/expenses tables, and quick-action links.
- **Shipments**: Create, edit, delete, search, and filter shipments by status (`Pending`, `In Transit`, `Delivered`, `Delayed`), with inline status updates.
- **Vehicles**: Register, edit, and remove fleet vehicles (`Truck`, `Container`, `Trailer`, `Tanker`, `Pickup`, `Other`), track capacity, and update assigned drivers or vehicle status (`Available`, `On Trip`, `Maintenance`) inline.
- **Drivers**: Add, edit, and delete drivers with duplicate license number checks, status tracking (`Available`, `On Trip`, `On Leave`), and synchronized vehicle assignment updates.
- **Expenses**: Record, edit, filter, and delete operational expenses (`Fuel`, `Maintenance`, `Toll`, `Other`) linked to fleet vehicles with category-level totals.

### Workspace Experience
- **Global Search (`⌘K` / `Ctrl+K`)**: Instant search in the dashboard header across shipments, vehicles, drivers, and expenses with grouped results, clear button, empty-state handling, and direct click-to-navigate support.
- **Operational Notifications**: Real-time alerts derived directly from live project data (delayed/pending/in-transit shipments, vehicles in maintenance or unassigned, drivers on leave) with unread indicator and persistent individual or bulk **Mark as Read** controls.
- **Profile & Settings (`/dashboard/settings`)**:
  - **Profile Settings**: Update the signed-in user's full name with validation while preserving account ID, email, company, and authentication credentials, syncing changes immediately across the header and dashboard.
  - **Appearance Settings**: Switch between **Light Mode** and **Dark Mode** via a dropdown synchronized with the header `Sun`/`Moon` theme toggle.
- **Theme System**: Centralized `ThemeContext` applying root-level `[data-theme="light" | "dark"]` CSS tokens with `localStorage` persistence and pre-paint theme initialization.
- **Responsive Design**: Collapsible desktop sidebar (`>= 1024px`) and off-canvas overlay navigation drawer with backdrop on tablets and mobile devices (`< 1024px`), verified down to `360px` width across all dashboard pages.

### Authentication & Session Security
- Client-side account registration and sign-in powered by the browser **Web Crypto API** (`PBKDF2` with `SHA-256`, `310,000` iterations, and random 16-byte per-user salts).
- Configurable session persistence (`localStorage` when **Remember me** is checked, `sessionStorage` otherwise).
- Protected `/dashboard/*` routes redirecting unauthenticated users to `/signin`, plus clean session termination from both the header profile dropdown and sidebar logout button.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| UI Library | React 19 (`react`, `react-dom`) |
| Build Tool | Vite 8 (`@vitejs/plugin-react`) |
| Routing | React Router DOM 7 |
| State Management | React Context API (`AppDataContext`, `ThemeContext`) |
| Charts | Recharts |
| Icons | Lucide React |
| Linting | ESLint 10 (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |

---

## Project Structure

```text
├── index.html                        # Entry HTML & pre-paint theme loader
├── package.json                      # Project metadata, dependencies, and scripts
├── vercel.json                       # SPA rewrite rule for Vercel deployment
├── vite.config.js                    # Vite configuration
└── src/
    ├── App.jsx                       # Route definitions, ProtectedRoute, and ThemeProvider
    ├── main.jsx                      # React root & BrowserRouter mount
    ├── index.css                     # Global reset and Light/Dark CSS custom properties
    ├── context/
    │   ├── AppDataContext.jsx        # Centralized logistics data state & localStorage sync
    │   └── ThemeContext.jsx          # Global Light/Dark theme state & persistence
    ├── data/
    │   └── initialData.jsx           # Seed data for shipments, vehicles, drivers, and expenses
    ├── utils/
    │   ├── auth.js                   # PBKDF2 auth, session management, and profile updates
    │   ├── globalSearch.js           # Cross-module header search logic
    │   └── notifications.js          # Operational alert generator & read-state persistence
    ├── components/
    │   ├── auth/                     # SignIn & SignUp pages and styles
    │   └── layout/                   # DashboardLayout, Header, and Sidebar
    └── pages/
        ├── Dashboard.jsx             # Overview dashboard
        ├── shipments/                # Shipments module
        ├── vehicles/                 # Vehicles module
        ├── drivers/                  # Drivers module
        ├── expenses/                 # Expenses module
        └── settings/                 # Profile & Appearance settings page
```

---

## Getting Started

### Prerequisites
- **Node.js** `18+` (recommended LTS)
- **npm** `9+`

### Installation & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the local URL shown in the terminal (default `http://localhost:5173`), create an account on `/signup`, and sign in on `/signin` to access `/dashboard`.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Bundle the application for production into `dist/` |
| `npm run lint` | Run ESLint across all `.js` and `.jsx` files |
| `npm run preview` | Serve the production `dist/` build locally |

---

## Application Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Redirects to `/signin` |
| `/signin` | Public | User sign-in page |
| `/signup` | Public | Account registration page |
| `/dashboard` | Protected | Overview KPIs, charts, and recent activity |
| `/dashboard/shipments` | Protected | Shipment management |
| `/dashboard/vehicles` | Protected | Fleet & vehicle management |
| `/dashboard/drivers` | Protected | Driver management |
| `/dashboard/expenses` | Protected | Operational expense tracking |
| `/dashboard/settings` | Protected | Profile editing & Light/Dark theme settings |

---

## Local Storage & State Architecture

TransitOS runs completely client-side with zero backend setup required. Data and preferences persist locally in the browser:

| Storage Key | Scope | Purpose |
| --- | --- | --- |
| `transitos_users` | `localStorage` | Registered user accounts (salted PBKDF2 password hashes) |
| `transitos_current_user` | `localStorage` / `sessionStorage` | Active signed-in user session |
| `transitos_app_data` | `localStorage` | Shipments, vehicles, drivers, and expenses state |
| `transitos_read_notifications` | `localStorage` | IDs of notifications marked as read |
| `transitos_theme` | `localStorage` | Saved UI theme (`"light"` or `"dark"`) |

---

## Deployment

This project includes a [vercel.json](vercel.json) rewrite rule so client-side React Router routes resolve cleanly on refresh:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ]
}
```

To deploy a static production build on **Vercel** or any static host:
1. Build command: `npm run build`
2. Output directory: `dist`
