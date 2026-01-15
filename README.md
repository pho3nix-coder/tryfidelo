# Fidelo

Fidelo is a modern, full-stack marketplace application built with a powerful combination of technologies to deliver a seamless and feature-rich user experience.

## Description

This project is a comprehensive e-commerce and service marketplace platform that connects buyers, sellers, service providers, and delivery riders. It features role-based dashboards, secure authentication, real-time messaging, and a robust backend to manage listings, bookings, and deliveries.

## File Structure

```
.
├── README.md
├── components.json
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── public
│   ├── tryfidelo.png
│   └── vite.svg
├── src
│   ├── App.css
│   ├── App.tsx
│   ├── assets
│   ├── components
│   ├── contexts
│   ├── hooks
│   ├── index.css
│   ├── lib
│   ├── main.tsx
│   ├── pages
│   └── types
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Technologies Used

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **UI Components:** Radix UI, Lucide React
- **Routing:** React Router DOM
- **State Management:** React Context API
- **Form Handling:** React Hook Form, Zod
- **Linting:** ESLint, TypeScript ESLint

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/fidelo.git
   cd fidelo
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Usage

1. **Run the development server:**
   ```bash
   npm run dev
   ```
   This will start the Vite development server, and you can view the application in your browser at `http://localhost:5173`.

2. **Build for production:**
   ```bash
   npm run build
   ```
   This will create a `dist` directory with the production-ready build of the application.

3. **Lint the code:**
   ```bash
   npm run lint
   ```
   This will run the ESLint checks to ensure code quality and consistency.
