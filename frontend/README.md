Developed by Trijal Shukla

This is a complete authentication system built with the MERN stack (MongoDB, Express, React, Node.js).
The goal was to create a clean and modern login experience — something that feels smooth, animated, and visually interesting instead of the usual static forms.

To achieve this, the project includes:

1.A real-time 3D animated background (React Three Fiber)

2.Beautiful glassmorphism UI

3.Smooth page transitions using Framer Motion

4.Secure authentication with JWT (Access + Refresh tokens)

5.Fully responsive UI built with Tailwind

6.Protected routes + Auto login refresh system
------------------------------------------------------------------------------------
== Features ==

// Authentication

//Signup & Login

//Access token (short expiry)

//Refresh token (long expiry)

//Automatic token refresh

//Logout system

//Error handling

//Protected dashboard
--------------------------------------------------------------------------------------
==Frontend (React + Vite)==

//Modern UI with Tailwind CSS

//3D Live Background

//Smooth entrance animations

//Glass panels & soft shadows

//Dashboard greeting

//Responsive on all screens
---------------------------------------------------------------------------------------
==Backend (Node + Express)==

MongoDB with Mongoose

Secure JWT-based auth

Environment-driven configuration

Clean modular routes and controllers
----------------------------------------------------------------------------------------
== Project Structure ==

Task1/
│
├── backend/
│   ├── config/db.js
│   ├── controllers/authController.js
│   ├── middleware/authMiddleware.js
│   ├── models/User.js
│   ├── routes/auth.js
│   ├── utils/token.js
│   ├── server.js
│   └── .env
│
├── frontend/
|   ├──services/
|   |   ├──api.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── Live3DBackground.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── Footer.jsx
│   │   │   
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   ├── App.jsx
│   │   |── main.jsx
|   |   |── index.css
│   |
│   └── vite.config.js
│
└── README.md
-----------------------------------------------------------------------------------------------------------
== How Authentication Works (Simple Explanation)==

When a user logs in → server sends an access token + refresh token

Access token lives ~15 minutes

Refresh token lives ~7 days

When access token expires, the refresh token quietly asks for a new one

User stays logged in until refresh token expires or they press logout

This creates a smooth, reliable session experience.
-----------------------------------------------------------------------------------------------------------
==UI/UX Behavior==

✔ Login → Dashboard

Smooth fade + slide animation

✔ Logout → Login

Same soft animation

✔ Page Refresh

No flicker thanks to optimized 3D Canvas + Suspense

✔ Dashboard

Glassmorphism card with greeting, logout button, and animated glow
-----------------------------------------------------------------------------------------------------------
== Developer ==

Created by: Trijal Shukla

🔗 Connect With Me

GitHub: https://github.com/trijalcodes

LinkedIn: https://linkedin.com/in/trijalshukla

Instagram: https://instagram.com/trijxl

Support

If this project helped you, consider giving it a ⭐ on GitHub — it really helps and motivates!
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
