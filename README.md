# Cal.com Clone - SDE Intern Assignment

A fully functional scheduling platform built to replicate the core experience of Cal.com. This application allows users to manage event types, set availability, and handle public bookings through a clean, responsive interface.

## Tech Stack
- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Mock Database**: In-memory singleton store (No external DB required for demo)

## Core Features Implemented

### 1. Event Types Management
- Dashboard to view all event types.
- Mock support for creating, editing, and deleting event types.
- Unique public booking links for each event type (e.g., `/book/15-min`).

### 2. Availability Settings
- Interface to set available days of the week.
- Time slot configuration for each day.
- Global timezone settings (Mocked as UTC for consistency).

### 3. Public Booking Page
- Interactive calendar view to select dates.
- Dynamic time slot display based on availability.
- Booking form with validation.
- Double-booking prevention logic (implemented in the mock store).
- Success confirmation page.

### 4. Bookings Dashboard
- View upcoming and past bookings.
- Cancel bookings (Mock implementation).
- Clean, tabular layout inspired by Cal.com.

## Design Decisions
- **UI/UX**: Closely followed Cal.com's minimalist design language, using a grayscale palette with high-contrast elements.
- **Responsiveness**: The booking page and dashboards are designed to be mobile-friendly.
- **Mock Data**: The system is seeded with sample event types and bookings for immediate evaluation.

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

## Deployment
This application is optimized for deployment on **Vercel**. 
1. Push the code to GitHub.
2. Connect the repository to Vercel.
3. The application will be automatically deployed.

---
*Developed for the SDE Intern Fullstack Assignment.*
