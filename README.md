# FitBuddy — Health & Wellness (Expo + NativeWind)

Lightweight React Native app built with Expo showcasing exercises and wellness tips. Uses local mock JSON data, Redux Toolkit, AsyncStorage, NativeWind (Tailwind for RN) and Expo Router.

Getting started

1. Install dependencies (PowerShell):

```powershell
# Install runtime deps
npm install

# Expo router
npx expo install expo-router

# NativeWind runtime
npm install nativewind
npm install -D tailwindcss postcss autoprefixer

# Redux
npm install @reduxjs/toolkit react-redux

# AsyncStorage
npx expo install @react-native-async-storage/async-storage

# Formik + Yup
npm install formik yup

# Vector icons
npx expo install @expo/vector-icons

# Gesture handler
npx expo install react-native-gesture-handler
```

2. Start Expo:

```powershell
npm run start
# or
expo start
```

Notes
- Login with demo credentials: `username: demo`, `password: password123` (stored in `assets/mock/users.json`).
- Mock items: `assets/mock/items.json`.
- Navigation uses Expo Router (file-based) under `app/`.

Folder overview
- `app/` — Expo Router pages and layouts
- `components/` — UI components (`Card`, `Header`)
- `redux/` — store, slices, typed hooks
- `services/` — mockService for local JSON
- `assets/mock/` — mock data files

Next steps
- Polish UI further, add animations, or integrate a real backend.
# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
