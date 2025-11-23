import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Formik } from 'formik';
import React from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import * as Yup from 'yup';
import { useAppSelector } from '../../redux/hooks';
import { addUser } from '../../services/mockService';

export default function Register() {
    const router = useRouter();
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
                <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#07070B' : undefined }} className="flex-1 bg-gradient-to-br from-purple-50 to-blue-50">
                    {/* Decorative circles */}
                    <View className="absolute top-0 left-0 w-64 h-64 bg-accent/10 rounded-full -translate-x-32 -translate-y-32" />
                    <View className="absolute bottom-0 right-0 w-56 h-56 bg-primary/10 rounded-full translate-x-20 translate-y-20" />

                    <View className="flex-1 items-center justify-center p-6">
                        <View className="w-full rounded-3xl shadow-2xl p-8" style={{ backgroundColor: theme === 'dark' ? '#0F0D23' : '#FFFFFF' }}>

                            {/* Logo/Icon */}
                            <View className="items-center mb-8">
                                <View className="w-20 h-20 bg-primary rounded-full items-center justify-center mb-4 shadow-lg">
                                    <Text className="text-4xl">🚀</Text>
                                </View>
                                <Text className="text-3xl font-bold mb-2" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>Join FitBuddy</Text>
                                <Text className="text-sm" style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>Start your fitness journey today</Text>
                            </View>

                            <Formik
                                initialValues={{ username: '', password: '', name: '' }}
                                validationSchema={Yup.object({
                                    username: Yup.string().required('Required'),
                                    password: Yup.string().min(6, 'Too short').required('Required'),
                                    name: Yup.string().required('Required'),
                                })}
                                onSubmit={async (values, { setSubmitting }) => {
                                    setSubmitting(true);
                                    const newUser = {
                                        id: 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
                                        username: values.username,
                                        password: values.password,
                                        name: values.name,
                                    };
                                    const ok = await addUser(newUser);
                                    setSubmitting(false);
                                    if (ok) {
                                        Alert.alert('Success', 'Account created. Please login.');
                                        router.replace('/(auth)/login' as any);
                                    } else {
                                        Alert.alert('Error', 'Failed to create account. Please try again.');
                                    }
                                }}
                            >
                                {({ handleChange, handleBlur, handleSubmit, values, errors, isSubmitting }) => (
                                    <View className="w-full">

                                        {/* Full Name */}
                                        <View className="mb-4">
                                            <Text className="text-sm font-semibold mb-2 ml-1" style={{ color: theme === 'dark' ? '#E5E7EB' : '#374151' }}>Full Name</Text>
                                            <TextInput
                                                placeholder="Enter your full name"
                                                value={values.name}
                                                onChangeText={handleChange('name')}
                                                onBlur={handleBlur('name')}
                                                className="border-2 rounded-xl px-4 py-4 text-base"
                                                style={{ backgroundColor: theme === 'dark' ? '#0B0B13' : '#F9FAFB', borderColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#E5E7EB', color: theme === 'dark' ? '#E5E7EB' : '#111827' }}
                                                placeholderTextColor="#9CA3AF"
                                            />
                                            {errors.name && (
                                                <Text className="text-red-500 text-xs mt-1 ml-1">⚠️ {errors.name}</Text>
                                            )}
                                        </View>

                                        {/* Username */}
                                        <View className="mb-4">
                                            <Text className="text-sm font-semibold mb-2 ml-1" style={{ color: theme === 'dark' ? '#E5E7EB' : '#374151' }}>Username</Text>
                                            <TextInput
                                                placeholder="Choose a username"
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
                                                placeholder="Create a password (min. 6 characters)"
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

                                        {/* Register Button */}
                                        <LinearGradient
                                            colors={['#6E3CE7', '#0AB0D6']}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            className="rounded-xl mb-4"
                                        >
                                            <TouchableOpacity
                                                onPress={handleSubmit as any}
                                                disabled={isSubmitting}
                                                className="py-4 items-center"
                                            >
                                                {isSubmitting ? (
                                                    <ActivityIndicator color="#fff" />
                                                ) : (
                                                    <Text className="text-white font-bold text-lg">Create Account</Text>
                                                )}
                                            </TouchableOpacity>
                                        </LinearGradient>

                                        {/* Divider */}
                                        <View className="flex-row items-center my-6">
                                            <View className="flex-1 h-px" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#E5E7EB' }} />
                                            <Text className="mx-4 text-sm" style={{ color: theme === 'dark' ? '#9CA3AF' : '#9CA3AF' }}>or</Text>
                                            <View className="flex-1 h-px" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : '#E5E7EB' }} />
                                        </View>

                                        {/* Login Link */}
                                        <TouchableOpacity
                                            onPress={() => router.push('/(auth)/login' as any)}
                                            className="items-center"
                                        >
                                            <Text style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>
                                                Already have an account?{' '}
                                                <Text style={{ color: theme === 'dark' ? '#AB8BFF' : '#AB8BFF', fontWeight: '700' }}>Sign In</Text>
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
