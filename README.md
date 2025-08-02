
# 🚖 Uber Clone – Frontend

This is the **frontend** for a full-stack Uber-like ride booking app. It includes separate flows for **users** and **captains** (drivers), supports login/signup, ride booking, ride status, and logout functionality.

---

## 📁 Project Structure

```
UBER-FRONTEND/
├── public/
├── src/
│   ├── assets/                # Static files (images, icons, etc.)
│   ├── components/            # Reusable UI components
│   ├── context/               # Global state using Context API
│   ├── pages/                 # Pages for Users & Captains
│   │   ├── CaptainHome.jsx
│   │   ├── CaptainLogin.jsx
│   │   ├── CaptainLogout.jsx
│   │   ├── CaptainProfile.jsx
│   │   ├── CaptainRiding.jsx
│   │   ├── CaptainSignup.jsx
│   │   ├── Home.jsx               # Landing/Home page
│   │   ├── Riding.jsx             # User ride status
│   │   ├── Start.jsx              # Ride selection/start page
│   │   ├── UserLogin.jsx
│   │   ├── UserLogout.jsx
│   │   ├── UserProtectWrapper.jsx
│   │   ├── UserSignup.jsx
│   ├── App.jsx                 # Route definitions
│   ├── App.css
│   ├── index.css
│   ├── main.jsx                # Entry point
├── .env
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── index.html
```

---

## 🚀 Features

### 🔑 Authentication
- Separate login/signup for **Users** and **Captains**
- Logout for both roles
- Protected routes using `UserProtectWrapper`

### 🧭 User Flow
- Select locations and start ride
- See ride progress/status
- Logout

### 🚗 Captain Flow
- Captain Dashboard (`CaptainHome`)
- See assigned rides (`CaptainRiding`)
- View/edit profile (`CaptainProfile`)
- Login and Signup screens
- Logout

### 🌐 UI/UX
- Tailwind CSS for fast styling
- Responsive layout for mobile and desktop
- Context API for global auth/user state
- Axios for API communication

---

## 🛠️ Tech Stack

- **React (Vite)**
- **Tailwind CSS**
- **Axios**
- **React Router**
- **Context API**
- **Remix Icons**
- **dotenv**

---

## ⚙️ Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/uber-clone-frontend.git
cd uber-clone-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```
VITE_BACKEND_URL=http://localhost:5000
```

### 4. Run the app

```bash
npm run dev
```

---

## 🌐 API Communication

All API requests are made via an Axios instance that uses:

- `VITE_BACKEND_URL` from `.env`
- `withCredentials: true` for secure cookie-based auth

---

## 🧪 TODO / Improvements

- [ ] Google Maps Integration
- [ ] WebSocket for live updates
- [ ] Role-based routing improvements
- [ ] Profile photo upload
- [ ] Driver rating & ride history

---

## 📄 License

MIT License

---

## 🙌 Acknowledgements

Built as a frontend part of a full-stack Uber clone project with role-based flows for learning and demonstration purposes.
