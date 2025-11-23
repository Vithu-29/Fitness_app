import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Formik } from 'formik';
import React from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import * as Yup from 'yup';

import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { login } from '../../redux/slices/authSlice';

export default function Login() {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const auth = useAppSelector((s) => s.auth) as any;
    const theme = useAppSelector((s: any) => s.settings?.theme || 'light');

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#07070B' : undefined }} className="flex-1 bg-gradient-to-br from-blue-50 to-purple-50">
                    {/* Decorative circles */}
                    <View className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-x-20 -translate-y-20" />
                    <View className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full translate-x-10 translate-y-10" />

                    <View className="flex-1 items-center justify-center p-6">
                        <View className="w-full rounded-3xl shadow-2xl p-8" style={{ backgroundColor: theme === 'dark' ? '#0F0D23' : '#FFFFFF' }}>

                            {/* Logo */}
                            <View className="items-center mb-8">
                                <View className="w-20 h-20 bg-primary rounded-full items-center justify-center mb-4 shadow-lg">
                                    <Text className="text-4xl">💪</Text>
                                </View>
                                <Text className="text-3xl font-bold mb-2" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>
                                    Welcome Back!
                                </Text>
                                <Text className="text-sm" style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>
                                    Sign in to continue your fitness journey
                                </Text>
                            </View>

                            <Formik
                                initialValues={{ username: '', password: '' }}
                                validationSchema={Yup.object({
                                    username: Yup.string().required('Required'),
                                    password: Yup.string().min(6, 'Too short').required('Required'),
                                })}
                                onSubmit={async (values, { setSubmitting, setErrors }) => {
                                    try {
                                        await dispatch(login(values)).unwrap();
                                        setSubmitting(false);
                                        router.replace('/(tabs)/home' as any);
                                    } catch (e: any) {
                                        setSubmitting(false);
                                        setErrors({ username: 'Invalid credentials' } as any);
                                    }
                                }}
                            >
                                {({ handleChange, handleBlur, handleSubmit, values, isSubmitting, errors }) => (
                                    <View>

                                        {/* Username */}
                                        <View className="mb-4">
                                            <Text className="text-sm font-semibold mb-2 ml-1" style={{ color: theme === 'dark' ? '#E5E7EB' : '#374151' }}>Username</Text>
                                            <TextInput
                                                placeholder="Enter your username"
                                                value={values.username}
                                                onChangeText={handleChange('username')}
                                                onBlur={handleBlur('username')}
                                                className="border-2 rounded-xl px-4 py-4 text-base"
                                                style={{ backgroundColor: theme === 'dark' ? '#0B0B13' : '#F9FAFB', borderColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#E5E7EB', color: theme === 'dark' ? '#E5E7EB' : '#111827' }}
                                                autoCapitalize="none"
                                                placeholderTextColor="#9CA3AF"
                                            />
                                            {errors.username && (
                                                <Text className="text-red-500 text-xs mt-1 ml-1">⚠️ {errors.username}</Text>
                                            )}
                                        </View>

                                        {/* Password */}
                                        <View className="mb-6">
                                            <Text className="text-sm font-semibold mb-2 ml-1" style={{ color: theme === 'dark' ? '#E5E7EB' : '#374151' }}>Password</Text>
                                            <TextInput
                                                placeholder="Enter your password"
                                                value={values.password}
                                                onChangeText={handleChange('password')}
                                                onBlur={handleBlur('password')}
                                                secureTextEntry
                                                className="border-2 rounded-xl px-4 py-4 text-base"
                                                style={{ backgroundColor: theme === 'dark' ? '#0B0B13' : '#F9FAFB', borderColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#E5E7EB', color: theme === 'dark' ? '#E5E7EB' : '#111827' }}
                                                placeholderTextColor="#9CA3AF"
                                            />
                                            {errors.password && (
                                                <Text className="text-red-500 text-xs mt-1 ml-1">⚠️ {errors.password}</Text>
                                            )}
                                        </View>

                                        {/* Login Button (LinearGradient) */}
                                        <LinearGradient
                                            colors={['#0AB0D6', '#6E3CE7']}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            className="rounded-xl mb-4"
                                        >
                                            <TouchableOpacity
                                                onPress={handleSubmit as any}
                                                disabled={isSubmitting || auth.loading}
                                                className="py-4 items-center"
                                            >
                                                {isSubmitting || auth.loading ? (
                                                    <ActivityIndicator color="#fff" />
                                                ) : (
                                                    <Text className="text-white font-bold text-lg">Login</Text>
                                                )}
                                            </TouchableOpacity>
                                        </LinearGradient>

                                        {/* Divider */}
                                        <View className="flex-row items-center my-6">
                                            <View className="flex-1 h-px" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#E5E7EB' }} />
                                            <Text className="mx-4 text-sm" style={{ color: theme === 'dark' ? '#9CA3AF' : '#9CA3AF' }}>or</Text>
                                            <View className="flex-1 h-px" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#E5E7EB' }} />
                                        </View>

                                        {/* Register Link */}
                                        <TouchableOpacity
                                            onPress={() => router.push('/(auth)/register' as any)}
                                            className="items-center"
                                        >
                                            <Text style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>
                                                Don't have an account?{' '}
                                                <Text style={{ color: theme === 'dark' ? '#AB8BFF' : '#030014', fontWeight: '700' }}>Sign Up</Text>
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </Formik>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
