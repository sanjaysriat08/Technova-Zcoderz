# Integrated Portal Folder Structure

```
integrated_portal/
├── docs/                        # Documentation (Schema, ER, Setup, etc.)
├── public/                      # Static assets
├── src/
│   ├── components/              # Shared UI components used across modules
│   ├── context/                 # React Context providers (AuthContext, etc.)
│   ├── modules/                 # Dedicated module folders
│   │   ├── admin/               # Admin Portal (User Management, etc.)
│   │   ├── login/               # Authentication and Login UI
│   │   ├── moderator/           # Moderator Dashboard and Approvals
│   │   ├── staff/               # Staff Dashboard and Investigations
│   │   └── user/                # Student/User Grievance Portal
│   ├── routes/                  # App routing logic (React Router, ProtectedRoutes)
│   ├── services/                # API and Backend services (Firebase, APIs)
│   ├── types/                   # TypeScript interfaces and types
│   ├── GRMApp.tsx               # Wrapper for User/Moderator/Staff dashboards
│   ├── App.css                  # Global styles
│   ├── main.tsx                 # Application entry point
│   └── vite-env.d.ts            # Vite typings
├── index.html                   # HTML entry point
├── package.json                 # Project dependencies
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite bundler configuration
```
