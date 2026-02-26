# Knowledge Sharing Platform – Frontend

React-based frontend for an AI-powered Knowledge Sharing Platform.
This application allows users to create, edit, and discover technical articles with AI-assisted writing features.

# 1. Approach

## Architecture Overview

The frontend is built using React and follows a component-based architecture.

Main Structure:

- Pages → Application screens  
- Components → Reusable UI components  
- Services → API communication using Axios  
- Styles → CSS styling  
- Routing → React Router DOM  

The frontend communicates with a Spring Boot backend using REST APIs.

## Folder Structure
src/
│
├── components
├── pages
├── services
├── styles
└── App.jsx

## Key Design Decisions

- Used React functional components with hooks
- Implemented JWT-based authentication
- Used Axios interceptor for automatic token handling
- Integrated React Quill as Rich Text Editor
- Created custom ProtectedRoute component
- Designed clean card-based article UI
- Separated search/filter UI from article card component

# 2. AI Usage (Mandatory Section)

## AI Tools Used

- ChatGPT (development assistance)
- OpenAI API (backend integration)

## Where AI Helped

- UI structure planning
- React component structure suggestions
- Axios configuration
- Protected route implementation
- AI feature flow design
- README structuring

## Manual Review & Corrections


Used ChatGPT to assist with UI structure and AI feature design, then manually refined state management, routing logic, and styling to ensure clean implementation.

# Features

## User Features

Searching Filtering

## AI-Assisted Features

- Improve Article Content
- Suggest Relevant Tags
- Generate AI Summary

# Technologies Used

- React
- React Router DOM
- Axios
- React Quill
- CSS
- JWT Authentication

Development Tools:

- VS Code
- Git
- Chrome Browser

# Setup Instructions

## Prerequisites

- Node.js (v18+ recommended)
- npm
- Backend server running on port 8080

## Installation

Inside frontend folder:
npm install

## Run Application
npm run dev
Frontend runs on:
http://localhost:5173
Make sure backend is running at:
http://localhost:8080

# Authentication Flow

1. User logs in
2. JWT token stored in localStorage
3. Axios interceptor attaches token to requests
4. Protected routes restrict unauthorized access

# Future Improvements

- Dark mode
- Pagination
- Infinite scroll
- Article likes and comments
- User profile page

# Author

Harshali Patil

---

# License

This project is for educational and demonstration purposes.
