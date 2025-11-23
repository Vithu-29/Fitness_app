import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useAppSelector } from '../redux/hooks';

export default function Index() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const theme = useAppSelector((s: any) => s.settings?.theme || 'light');

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem('fitbuddy_user');
        if (raw) {
          // user exists -> go to main tabs
          router.replace('/(tabs)/home' as any);
        } else {
          // no user -> go to auth
          router.replace('/(auth)/login' as any);
        }
      } catch (e) {
        router.replace('/(auth)/login' as any);
      } finally {
        setChecking(false);
      }
    })();
  }, [router]);

  if (checking) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme === 'dark' ? '#0B0B13' : '#FFFFFF' }}>
        <ActivityIndicator size="large" color="#AB8BFF" />
        <Text style={{ marginTop: 16, color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>Starting FitBuddy...</Text>
      </View>
    );
  }

  return null;
}
