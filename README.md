# SkillBridge

A modern professional networking and career platform with **role-based access control**.

## Features

### Authentication
- **Sign in / Sign up** with email & password
- **Role selection** on signup (Professional or Recruiter)
- **Sign out** from sidebar or header
- Session persisted in localStorage

### Roles & Access

| Role | Access |
|------|--------|
| **Professional** | Dashboard, Feed, Jobs, Network, Messages, Profile, Settings |
| **Recruiter** | Recruiter Dashboard, Manage Jobs, Candidates, Messages, Profile, Settings |
| **Admin** | Admin Dashboard, Analytics, Users, All Jobs, Settings |

Unauthorized access to role-specific dashboards is blocked and redirected.

### Dashboards
- **Professional Dashboard** – Profile views, applications, connections, activity feed, profile strength
- **Recruiter Dashboard** – Active jobs, applicants, interviews, hiring pipeline
- **Admin Dashboard** – Platform stats, recent signups, system health

### Other Features
- Interactive Feed (post, like, comment, share)
- Job listings with search, filter, save
- Network with connect/disconnect
- Real-time style messaging
- Notifications with mark-as-read
- Professional profile page
- Settings with privacy controls

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Professional | priya@example.com | password123 |
| Recruiter | rajesh@company.com | password123 |
| Admin | admin@skillbridge.com | admin123 |

## Tech Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS
- Client-side Auth Context + localStorage
- Role-based protected routes

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you will be redirected to the login page.

## Project Structure

```
src/
├── app/
│   ├── login/          # Sign in
│   ├── signup/         # Sign up + role selection
│   ├── dashboard/      # Professional dashboard
│   ├── recruiter/      # Recruiter dashboard
│   ├── admin/          # Admin dashboard
│   ├── page.tsx        # Feed
│   ├── jobs/           # Opportunities
│   ├── network/        # Connections
│   ├── messages/       # Chat
│   ├── notifications/
│   ├── profile/
│   └── settings/
├── components/
│   ├── AppShell.tsx    # Conditional layout
│   ├── Sidebar.tsx     # Role-aware navigation + logout
│   ├── Header.tsx
│   └── ProtectedRoute.tsx
└── context/
    └── AuthContext.tsx # Auth state, login, signup, roles
```
