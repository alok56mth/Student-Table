# Students Manager

A React-based Student Management System that allows you to manage, track, and export student records.

## Features

- **Student List** – View all students in a clean table with Name, Email, Age, and Actions columns
- **Add Student** – Add new students with form validation (all fields required, valid email format)
- **Edit Student** – Edit existing student details with pre-filled form data
- **Delete Student** – Remove students with a confirmation dialog
- **Search / Filter** – Filter students by name or email
- **Excel Export** – Download all or filtered student data as an Excel file
- **Simulated Loading** – Realistic loading states for async operations

## Tech Stack

- **React** (with TypeScript)
- **Vite** – Build tool
- **Tailwind CSS** – Styling
- **shadcn/ui** – UI components
- **Zod** – Form validation
- **React Hook Form** – Form handling
- **xlsx + file-saver** – Excel export

## Getting Started

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd studybuddy-sheet-main

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:8080`.

## Deployment

This project can be deployed on **Vercel**, **Netlify**, or any static hosting platform.

```sh
# Build for production
npm run build
```

The build output will be in the `dist/` folder.
