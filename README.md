# 💅 Blush Theory – Nail Design Website

## 📌 About the Project

**Blush Theory** is a nail design website developed using React.js and Tailwind CSS. It showcases different nail art designs with prices and provides a beautiful, user-friendly interface with a soft pink theme.

The project also includes user management functionality using Node.js, Express.js, and MongoDB.

## ✨ Features

- Beautiful and responsive homepage.
- Display of different nail art designs.
- Nail categories including Pink, French, Glitter, Floral, Red, and Party Nails.
- Price display for each nail design.
- Login page interface.
- Add User functionality.
- Show User details.
- React Router for page navigation.
- Backend API integration.
- MongoDB database connectivity.
- 404 Page Not Found functionality.

## 🛠️ Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript
- React.js
- Tailwind CSS
- React Router
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## 📂 Project Structure

```text
Blush-Theory/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Adduser.jsx
│   │   │   ├── App.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Showuser.jsx
│   │   │   └── Pagenotfound.jsx
│   │   ├── projectRoute.jsx
│   │   ├── Rev1.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   └── package.json
│
├── backend/
│   ├── database/
│   │   └── db.js
│   ├── src/
│   │   └── app.js
│   ├── views/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shubhangi279/Blush-Theory.git
```

### 2. Start the Backend

```bash
cd Blush-Theory/backend
npm install
npm start
```

The backend runs on:

```text
http://localhost:9900
```

Make sure MongoDB is running locally before starting the backend.

### 3. Start the Frontend

Open another terminal:

```bash
cd Blush-Theory/frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Fetch users |
| POST | `/api/users` | Add a new user |
| PUT | `/api/users/:userid` | Update user details |
| DELETE | `/api/users/:userid` | Delete a user |

## 🎯 Project Objective

The main objective of Blush Theory is to create an attractive nail design website while practising frontend development, React components, routing, API integration, and database connectivity.


⭐ Thank you for visiting Blush Theory!
