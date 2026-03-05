# Login Application

A full-stack login application built with React (frontend) and Node.js with Express (backend).

## Features

- Login page with username and password fields
- Backend API with credential validation
- Welcome page for authenticated users
- Remember username functionality
- Proper error handling and HTTP status codes
- Functional components with React Hooks

## Credentials

- **Username**: admin
- **Password**: admin

## Project Structure

```
omintas_assignment/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Login.js
│       │   └── Welcome.js
│       ├── App.js
│       ├── index.js
│       └── index.css
└── README.md
```

## Installation and Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```
   
   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```
   
   The application will run on `http://localhost:3000`

## API Endpoints

- `POST /login` - Validates user credentials
- `GET /health` - Health check endpoint

## Usage

1. Start both the backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Login with credentials: admin/admin
4. Check "Remember username" to save the username for future logins
5. After successful login, you'll be redirected to the welcome page
6. Use the logout button to return to the login page

## Technologies Used

### Frontend
- React 18
- React Router DOM
- React Hooks (useState, useEffect)
- CSS3

### Backend
- Node.js
- Express.js
- CORS middleware

## Features Implemented

✅ Functional components with React Hooks
✅ API integration with proper error handling
✅ Appropriate HTTP status codes (200 for success, 401 for unauthorized)
✅ Remember username functionality using localStorage
✅ Session management using sessionStorage
✅ Responsive design with modern CSS
✅ Form validation and loading states
✅ Clean code structure and organization
