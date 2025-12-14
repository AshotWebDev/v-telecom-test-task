# Admin Dashboard – React Application

## Overview

This project is a modern **Admin Dashboard** application developed using **React 18+**.  
The goal of the project is to demonstrate clean architecture, reusable components, responsive UI design, and proper usage of React best practices.

The application fully satisfies all the provided technical and functional requirements.

---

## Tech Stack

- **React 18**
- **Vite** – fast development & build tool
- **Tailwind CSS** – utility-first styling
- **Recharts** – data visualization
- **Lucide-react** – icon library
- **JavaScript (ES6+)**

---

## Key Features

- Responsive dashboard layout with **Sidebar**, **Header**, and **Main Content**
- Mobile-friendly navigation with **burger menu**
- Four KPI statistic cards
- Interactive and responsive chart
- “Recent Orders” data table
- Global **Dark / Light theme switcher**
- Mock data management
- Clean, readable, and scalable codebase

---

## Application Architecture

The project follows a modular and scalable folder structure:

```bash
public/
└── assets/
    └── images/
        ├── avatars
        ├── flags
        ├── logos
        └── statisticCards

src/
├── components/
│   ├── atoms/              # Small reusable UI elements
│   │   ├── Avatar
│   │   ├── Button
│   │   ├── DropDownItem
│   │   ├── MiniBarChart
│   │   ├── SearchInput
│   │   ├── SideBarItem
│   │   ├── StatusBadge
│   │   └── TableItem
│   │
│   ├── molecules/          # Combinations of atoms
│   │   ├── AreaChartCard
│   │   ├── BarChartCard
│   │   ├── Breadcrumb
│   │   ├── DropDown
│   │   ├── LanguageSwitcher
│   │   ├── ModeSwitcher
│   │   ├── Notifications
│   │   ├── PieChartCard
│   │   ├── StatisticCard
│   │   └── StatItem
│   │
│   ├── organisms/          # Complex UI sections
│   │   ├── ChartSection
│   │   ├── DashboardHeader
│   │   ├── Footer
│   │   ├── Header
│   │   ├── LatestOrders
│   │   ├── LatestTransactions
│   │   ├── Sidebar
│   │   └── StatisticCardList
│
├── pages/
│   └── DashboardPage.jsx   # Main dashboard page
│
├── templates/
│   └── AdminLayout.jsx     # Layout wrapper (Sidebar + Header)
│
├── contexts/
│   └── ThemeContext.jsx    # Dark/Light theme context
│   └── SidebarContext
│
├── data/                   # Mock data
│
├── App.jsx
├── App.css
├── main.jsx
└── index.css




## Installation Steps

1. Clone the repository or download the project files:
   ```bash
   git clone https://github.com/AshotWebDev/v-telecom-test-task
   cd v-telecom-test-task


2. Install all dependencies using npm or yarn:
    npm install

3. Run the development server locally:
    npm run dev
