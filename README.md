# Parking Lot Allocation System

A full-stack web application for managing parking spot allocations in a residential building using a raffle system. Built with Node.js (Express) backend, React frontend (TypeScript + TSX), and MongoDB for persistence.

## ✨ Highlights
- Role-based access (Admin / Resident) with secure JWT authentication
- Automated raffle system with fairness guarantees (runs every 3 months)
- Accessibility-first UI (ARIA labels, keyboard navigation, screen reader support)
- Error boundaries & graceful failure handling with toast notifications
- CI/CD with Render (backend) + Vercel (frontend) + MongoDB Atlas for seamless deployment
- Real-time updates and responsive design for modern UX

## 🧠 Architecture Decisions
- Frontend structured using **Atomic Design principles** for scalable, maintainable components
- React + Tailwind CSS + Emotion + Lucide icons for accessible and modern UI
- Service layer abstraction for API communication and reusability
- Centralized error handling via toast notifications + ErrorBoundary
- Stateless raffle logic on backend with DB persistence
- JWT for secure, scalable authentication
- Prototypes and UI layouts designed with **Figma**, assisted by AI-generated page layouts

## ♿ Accessibility
- Semantic HTML and ARIA labels on interactive elements (buttons, forms)
- Keyboard navigable dialogs and focus management
- High contrast colors and scalable typography
- Accessibility audits with [axe](https://www.deque.com/axe/)

## 🧪 Testing
- Backend: `cd backend && npm test`
- Frontend: `cd frontend && npm test` (tests in progress)
- Lint: `npm run lint`

## 📦 Tech Stack
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, Jest
- **Frontend**: React (TSX/TypeScript), Tailwind CSS, Emotion, Lucide Icons, Axios, React Toastify, Jest
- **Other**: ESLint, Concurrently, GitHub Actions

## ⚙️ Setup and Installation
1. **Clone the Repository**
2. **Install Dependencies**:
   - Run `npm install` in root, backend/, and frontend/.
3. **Set Up Database**:
   - Install MongoDB locally or use MongoDB Atlas (cloud).
   - Create a `.env` file in `backend/` with:
     ```
     MONGO_URI=mongodb://localhost:27017/parking-lot  # Or your Atlas URI
     PORT=3001
     JWT_SECRET=your_secret_key
     ```
4. **Run Locally**:
   - Start backend: `cd backend && npm start`
   - Start frontend: `cd frontend && npm start`
   - Access frontend at http://localhost:3000
   - API at http://localhost:3001
   - Swagger docs at http://localhost:3001/api-docs

## 📝 Usage
- **Resident**: Register and view assignment history.
- **Admin**: Manage residents/spots, trigger raffles, view history.
- **API**: RESTful endpoints documented in Swagger UI (/api-docs).

## 🔗 API Endpoints (Swagger)
Your API endpoints are available interactively via Swagger UI:
```
http://localhost:3001/api-docs
```
Includes:
   - Authentication (/auth/login, /auth/register)
   - Residents (/residents/...)
   - Raffles (/raffle/...)
   - Spots (/spots/...)
   - Supports JWT authentication and role-based access control.

### 🎨 Design
The frontend UI is built with **Tailwind CSS**, **Emotion (`@emotion/styled`)**, **Lucide icons**, and **global SCSS** for shared styles and overrides. This combination allows scalable, reusable, and accessible styling without relying on Material-UI.

- UI/UX mockups created with [Figma](https://www.figma.com/make/kMQ6fjZlQT4XIkda1APvYt/Admin-Dashboard-Design?fullscreen=1&t=D89Fcq1YycqgwP4X-1), assisted by AI
- Frontend structured with Atomic Design
- Scalable and reusable components with Tailwind CSS + Emotion

### 🔁 CI/CD
- Automatic deployment on push to main via Render (backend) and Vercel (frontend)
- Integrated with MongoDB Atlas for cloud database
- Linting and testing on every PR for quality assurance

## 🚀 Project Links

- **Backend:** [Render](https://parking-lot-raffle-system.onrender.com)
- **Swagger (API Docs):** [View Documentation](https://parking-lot-raffle-system.onrender.com/api-docs/)
- **Frontend:** [Vercel](https://parking-lot-raffle-system-1er25pec6-arleths-projects-53d21f76.vercel.app)

## 📄 License
MIT
