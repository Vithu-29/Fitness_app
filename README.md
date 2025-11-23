# FitBuddy — Health & Wellness App (Expo + NativeWind)

**FitBuddy** is a lightweight React Native app built with **Expo**, designed to help users track fitness habits, discover workouts, and maintain a healthy lifestyle. The app uses **local mock JSON data**, **Redux Toolkit**, **AsyncStorage**, **NativeWind (Tailwind for React Native)**, and **Expo Router** for smooth navigation.

---

## Features

* **User Authentication:** Login & Registration with mock data
* **Home Screen:** Discover workouts with pull-to-refresh
* **Favourites:** Save favourite workouts with gradient cards
* **Profile:** View user details and quick actions like Settings & Logout
* **Gamification:** Track progress and rewards (planned feature)
* **Redux Toolkit:** State management for user and workouts
* **NativeWind:** Tailwind-style UI for React Native
* **AsyncStorage:** Persistent login & local storage
* **Responsive UI:** Gradient headers, rounded cards, and shadow effects

---

## Demo Credentials

* **Username:** `demo`
* **Password:** `password123`

> Credentials are stored in `assets/mock/users.json`.

---

## Getting Started

### 1. Install Dependencies

Open PowerShell / Terminal in your project directory:

```powershell
# Install runtime dependencies
npm install

# Expo Router
npx expo install expo-router

# NativeWind runtime
npm install nativewind
npm install -D tailwindcss postcss autoprefixer

# Redux
npm install @reduxjs/toolkit react-redux

# AsyncStorage
npx expo install @react-native-async-storage/async-storage

# Formik + Yup for forms
npm install formik yup

# Expo Vector Icons
npx expo install @expo/vector-icons

# Gesture Handler
npx expo install react-native-gesture-handler

# Expo Linear Gradient
npx expo install expo-linear-gradient
```

### 2. Start the App

```powershell
npm run start
# or
expo start
```

You can open the app on:

* **Android Emulator**
* **iOS Simulator**
* **Expo Go App**
* **Development Build**

---

## Project Structure

```
app/             # Expo Router pages and layouts
components/      # UI components (Card, Header, etc.)
redux/           # Store, slices, typed hooks
services/        # Mock API service (mock JSON handling)
assets/mock/     # Mock data files (users, workouts)
```

---

## Screens Overview

* **Login / Register:** Form validation using Formik + Yup, gradient backgrounds
* **Home:** Discover workouts, pull-to-refresh, dynamic gradient header
* **Favourites:** Saved workouts with gradient cards, empty state illustration
* **Profile:** User info, quick actions, logout button with gradient header
* **Future Features:** Gamification, streaks, rewards, habit tracking insights

---

## Useful Commands

```bash
# Start Expo with cache cleared
expo start -c

# Reset project (moves starter code to app-example)
npm run reset-project
```

---

## Learn More

* [Expo Documentation](https://docs.expo.dev/) — Fundamentals & guides
* [NativeWind Docs](https://www.nativewind.dev/) — Tailwind for React Native
* [Redux Toolkit](https://redux-toolkit.js.org/) — State management
* [Formik](https://formik.org/) & [Yup](https://github.com/jquense/yup) — Form handling & validation

---

## Community

Join the Expo and React Native community to share ideas and get support:

* [Expo GitHub](https://github.com/expo/expo)
* [Expo Discord](https://chat.expo.dev/)
* [React Native Community](https://reactnative.dev/community)

---

💡 **Tip:** This project currently uses **mock JSON data**. You can easily replace it with a real backend API in `services/mockService.ts` when ready.
