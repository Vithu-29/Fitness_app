import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Switch, Text, TouchableOpacity, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { logout } from '../../redux/slices/authSlice';
import { clearFavourites } from '../../redux/slices/favouritesSlice';
import { toggleTheme } from '../../redux/slices/settingsSlice';

export default function Profile() {
    const user = useAppSelector((s: any) => s.auth?.user) as any;
    const dispatch = useAppDispatch();
    const router = useRouter();
    const theme = useAppSelector((s: any) => s.settings?.theme || 'light');

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearFavourites());
        router.replace('/(auth)/login' as any);
    };

    return (
        <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#0B0B13' : '#FFFFFF' }}>

            {/* Header Section with Gradient */}
            <LinearGradient
                colors={['#6E3CE7', '#0AB0D6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="px-6 pt-12 pb-8 rounded-b-3xl shadow-lg"
            >
                <View className="flex-row items-center justify-between mb-2">
                    <View>
                        <Text className="text-white/80 text-sm font-medium">Account Settings</Text>
                        <Text className="text-white text-2xl font-bold mt-1">
                            {user ? user.name : 'Guest'}
                        </Text>
                    </View>
                    <View style={{ backgroundColor: 'rgba(255,255,255,0.2)' }} className="p-3 rounded-full">
                        <Feather name="user" size={24} color="#fff" />
                    </View>
                </View>
            </LinearGradient>

            {/* Content Section */}
            <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 24 }}>

                <Text className="text-xl font-bold" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827', marginBottom: 12 }}>
                    Profile Details
                </Text>

                {/* Profile Info Card */}
                <View className="rounded-xl p-5 shadow-sm mb-4" style={{ backgroundColor: theme === 'dark' ? '#0F0D23' : '#FFFFFF' }}>
                    <View className="flex-row items-center mb-4">
                        <View className="p-4 rounded-full mr-4" style={{ backgroundColor: theme === 'dark' ? 'rgba(171,139,255,0.08)' : undefined }}>
                            <Feather name="user" size={32} color="#AB8BFF" />
                        </View>
                        <View>
                            <Text className="text-sm" style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>Full Name</Text>
                            <Text className="text-lg font-semibold mt-1" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>
                                {user ? user.name : 'Guest User'}
                            </Text>
                        </View>
                    </View>

                    {user?.email && (
                        <View className="flex-row items-center pt-4 border-t" style={{ borderTopColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#F3F4F6' }}>
                            <View className="p-3 rounded-full mr-4" style={{ backgroundColor: theme === 'dark' ? 'rgba(171,139,255,0.08)' : undefined }}>
                                <Feather name="mail" size={20} color="#AB8BFF" />
                            </View>
                            <View>
                                <Text className="text-sm" style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>Email Address</Text>
                                <Text className="text-base mt-1" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>
                                    {user.email}
                                </Text>
                            </View>
                        </View>
                    )}
                </View>

                {/* Quick Actions */}
                <Text className="text-xl font-bold mb-4 mt-2" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>
                    Quick Actions
                </Text>

                <View style={{ marginTop: 6, marginBottom: 6 }}>
                    <View className="rounded-xl p-4 flex-row items-center justify-between shadow-sm" style={{ backgroundColor: theme === 'dark' ? '#0F0D23' : '#FFFFFF' }}>
                        <View className="flex-row items-center">
                            <View className="p-3 rounded-full mr-3" style={{ backgroundColor: theme === 'dark' ? 'rgba(171,139,255,0.08)' : undefined }}>
                                <Feather name="moon" size={20} color="#AB8BFF" />
                            </View>
                            <Text className="font-medium" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>Dark Mode</Text>
                        </View>
                        <Switch
                            value={theme === 'dark'}
                            onValueChange={() => dispatch(toggleTheme() as any)}
                            trackColor={{ false: '#d1d5db', true: '#6E3CE7' }}
                            thumbColor={theme === 'dark' ? '#fff' : '#fff'}
                        />
                    </View>
                </View>

                <TouchableOpacity
                    className="rounded-xl p-4 flex-row items-center justify-between shadow-sm mb-3"
                    style={{ backgroundColor: theme === 'dark' ? '#0F0D23' : '#FFFFFF' }}
                >
                    <View className="flex-row items-center">
                        <View className="bg-primary/10 p-3 rounded-full mr-3">
                            <Feather name="help-circle" size={20} color="#AB8BFF" />
                        </View>
                        <Text className="font-medium" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>Help & Support</Text>
                    </View>
                    <Feather name="chevron-right" size={20} color="#9CA3AF" />
                </TouchableOpacity>

                {/* Gradient Logout Button */}
                <LinearGradient
                    colors={['#FF4D4D', '#FF0000']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="mt-6 rounded-xl shadow-lg"
                >
                    <TouchableOpacity
                        onPress={handleLogout}
                        className="py-4 rounded-xl flex-row justify-center items-center"
                    >
                        <Feather name="log-out" size={20} color="#fff" />
                        <Text className="text-white font-semibold text-base ml-2">
                            Logout
                        </Text>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
        </View>
    );
}
