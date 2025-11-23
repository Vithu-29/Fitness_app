import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack, useSegments } from "expo-router";
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { restoreSession } from '../redux/slices/authSlice';
import { restoreFavourites } from '../redux/slices/favouritesSlice';
import { restoreTheme } from '../redux/slices/settingsSlice';
import { store } from '../redux/store';
import './globals.css';

function RootLayoutInner() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((s: any) => s.settings?.theme || 'light');

  useEffect(() => {
    // restore auth session
    dispatch(restoreSession() as any);

    // restore theme preference
    dispatch(restoreTheme() as any);

    // restore favourites from AsyncStorage
    (async () => {
      try {
        const raw = await AsyncStorage.getItem('fitbuddy_favs');
        if (raw) {
          const arr = JSON.parse(raw);
          dispatch(restoreFavourites(arr) as any);
        }
      } catch (e) {
        // ignore
      }
    })();
  }, [dispatch]);

  const segments = useSegments();
  const isAuth = segments && segments[0] === '(auth)';

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme === 'dark' ? '#0B0B13' : '#FFFFFF' }}>
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <RootLayoutInner />
    </Provider>
  );
}
