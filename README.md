# Parking Lot Allocation System

[![Backend Lint](https://github.com/ArlethVargas/parking-lot-raffle-system/actions/workflows/backend-lint.yml/badge.svg)](https://github.com/ArlethVargas/parking-lot-raffle-system/actions/workflows/backend-lint.yml)
[![Frontend Lint](https://github.com/ArlethVargas/parking-lot-raffle-system/actions/workflows/frontend-lint.yml/badge.svg)](https://github.com/ArlethVargas/parking-lot-raffle-system/actions/workflows/frontend-lint.yml)
[![Backend Tests](https://github.com/ArlethVargas/parking-lot-raffle-system/actions/workflows/backend-tests.yml/badge.svg)](https://github.com/ArlethVargas/parking-lot-raffle-system/actions/workflows/backend-tests.yml)
[![Frontend Tests](https://github.com/ArlethVargas/parking-lot-raffle-system/actions/workflows/frontend-tests.yml/badge.svg)](https://github.com/ArlethVargas/parking-lot-raffle-system/actions/workflows/frontend-tests.yml)

# Description

A full-stack application for managing parking spot allocations in a residential building using a raffle system.

## Features
- **Raffle System**: Fair random assignment of parking spots among registered residents, run every 3 months.
- **Resident Features**: Register for raffles, view assignment history.
- **Admin Features**: Manage residents (CRUD), manually trigger raffles, manage parking spots.
- **Real Database Integration**: MongoDB for persistent data storage.
- **Unit Testing**: Comprehensive tests for core logic and components.
- **Linting**: ESLint for code quality.

## Tech Stack
- **Backend**: Node.js, Express, MongoDB (Mongoose), Jest (testing).
- **Frontend**: React, Axios, Jest (testing).
- **Other**: ESLint, Concurrently.

## Setup
1. Clone the repo.
2. Run `npm install` in root, backend/, and frontend/.
3. **Set Up Database**:
- Install MongoDB locally or use MongoDB Atlas (cloud).
- Create a `.env` file in `backend/` with:
  ```
  MONGO_URI=mongodb://localhost:27017/parking-lot  # Or your Atlas URI
  PORT=3001
  ```
3. Start backend: `cd backend && npm start`
4. Start frontend: `cd frontend && npm start`
- Access frontend at `http://localhost:3000`.
- API at `http://localhost:3001`.

## API Endpoints
### Raffle
- `POST /api/raffle/run`: Trigger raffle (returns assignments).

### Residents
- `POST /api/residents/register`: Register a resident.
- `GET /api/residents`: Get all residents (admin).
- `GET /api/residents/:id/history`: Get resident history.
- `PUT /api/residents/:id`: Update resident (admin).
- `DELETE /api/residents/:id`: Delete resident (admin).

### Spots
- `GET /api/spots`: Get all spots (admin).
- `POST /api/spots`: Add a spot (admin).

## Design Decisions
- **Modular Architecture**: Separated services, controllers, and routes for maintainability.
- **DB Integration**: Used Mongoose for schema-based data handling.
- **Testing**: Unit tests with Jest, mocking for DB and API calls.
- **Security**: Basic CORS and helmet; expand with auth for production.
- **UI/UX**: Simple React components with conditional rendering for roles.

## Testing
- **Backend**: `cd backend && npm test`.
- **Frontend**: `cd frontend && npm test`.
- **Linting**: `npm run lint` (root).

## Nice-to-Have (Future Enhancements)
- CI/CD with GitHub Actions.
- Authentication for roles.
- Email notifications for raffle results.

