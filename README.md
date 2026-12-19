# pmusdt-app (PMUSDT.COM)

A responsive dark-mode cryptocurrency exchange front-end built with **React**, **TypeScript**, **Vite**, **Material UI**, and **Supabase Authentication**.

## Live Demo

[https://pmusdt-app.onrender.com](https://pmusdt-app.onrender.com)

## Features

- **Exchange Interface:** Main landing page (`/`) for initiating currency exchange flows.
- **Authentication & Password Recovery:** Sign up, login, forgot password, and email-based password reset powered by Supabase Auth (`/login`, `/register`, `/forgot`, `/change-password`).
- **Protected Dashboard:** Authenticated user area with nested routes for dashboard overview, profile, and partner views (`/dashboard`, `/dashboard/profile`, `/dashboard/partner`).
- **Info Pages & Custom 404:** Includes About, Contact, and FAQ pages, plus a custom `NotFoundPage` for unmatched routes.
- **Responsive Dark UI:** Built with Material UI following an atomic-style component structure.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **UI Library:** Material UI (`@mui/material`)
- **Routing:** React Router (`react-router-dom`)
- **Auth:** Supabase
- **Deployment:** Render (Static Site)

## Project Structure

```text
src/
├── components/
│   ├── atoms/        # Shared base components (e.g., ProtectedRoute)
│   ├── organisms/    # Header, Footer
│   └── templates/    # DashboardLayout
├── context/          # AuthContext
└── pages/            # Exchange, Auth, Dashboard, Info & NotFound pages
```

## Getting Started

1. Clone the repository:

```bash
git clone [https://github.com/owler1311/pmusdt-app.git](https://github.com/owler1311/pmusdt-app.git)
cd pmusdt-app
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Create a `.env` file in the root directory and add your Supabase project URL and public key using the variable names referenced in your Supabase client file.

4. Start the development server:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

## Deployment Notes

- **Render SPA Routing:** Configured a rewrite rule (`Source: /*`, `Destination: /index.html`, `Action: Rewrite`) so direct navigation and browser refreshes on internal routes work properly.
- **Supabase Auth URLs:** Set `Site URL` to the production Render domain and whitelisted both local and production `/change-password` URLs in `Redirect URLs` for password recovery.