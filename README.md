# Clinic-X

A comprehensive clinic management system with separate interfaces for patients, doctors, and administrators.

## Features

- Patient appointment booking
- Doctor management and scheduling
- Admin dashboard for clinic management
- User authentication and authorization
- Image uploads via Cloudinary

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Cloud Storage**: Cloudinary

## Project Structure

```
Clinic-X/
├── frontend/     # Patient-facing frontend
├── admin/        # Admin dashboard frontend
└── backend/      # Express.js backend API
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB
- Cloudinary account (for image uploads)

### Installation

1. Clone the repository
2. Install dependencies for each part:
   - `cd backend && npm install`
   - `cd frontend && npm install`
   - `cd admin && npm install`

3. Set up environment variables in `backend/.env`

4. Run the backend server:
   ```bash
   cd backend
   npm start
   ```

5. Run the frontend:
   ```bash
   cd frontend
   npm run dev
   ```

6. Run the admin panel:
   ```bash
   cd admin
   npm run dev
   ```

## License

ISC

