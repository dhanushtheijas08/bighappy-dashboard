## What This Project Is About

This project is a frontend interview assignment built with React, TypeScript, Vite, and Tailwind CSS.

## Setup Guide

### Prerequisites

Install the following on your machine:

- **Node.js**: version 20+ recommended
- **Package Manager**: npm (recommended)

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`). Open it in your browser.

### 3) Build for production

```bash
npm run build
```

This runs TypeScript checks and creates an optimized production build in `dist/`.

### 4) Preview production build locally

```bash
npm run preview
```

### 5) Run lint checks

```bash
npm run lint
```

## Core User Flow

When the app loads, the user can navigate and analyze campaign performance in three major sections:

1. **Deals**

- Review deal-level information and statuses.

1. **Analytics Overview**

- Check quick KPI cards (impressions, performance, delivery, IO budget, and deal budget).

1. **Performance Analytics**

- Filter by time and metric dimensions.
- View summaries and trend charts.
- Export performance insights.

## Project Structure (Short)

```text
interview-project/
├── src/
│   ├── components/
│   │   ├── analytics/
│   │   ├── common/
│   │   ├── deals/
│   │   └── performance-analytics/
│   ├── context/
│   ├── data/
│   ├── lib/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig*.json
└── README.md
```

