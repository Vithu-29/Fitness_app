import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import Card from '../../components/Card';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { loadItems } from '../../redux/slices/itemsSlice';

export default function Home() {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const itemsState = useAppSelector((s) => s.items) as any;
    const user = useAppSelector((s: any) => s.auth?.user) as any;
    const theme = useAppSelector((s: any) => s.settings?.theme || 'light');

    useEffect(() => {
        dispatch(loadItems());
    }, [dispatch]);

    const onRefresh = useCallback(() => {
        dispatch(loadItems());
    }, [dispatch]);

    return (
        <View style={{ flex: 1, backgroundColor: theme === 'dark' ? '#0B0B13' : '#FFFFFF' }}>
            {/* Gradient Header */}
            <LinearGradient
                colors={['#6E3CE7', '#0AB0D6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="px-6 pt-12 pb-8 rounded-b-3xl shadow-lg"
            >
                <View className="flex-row items-center justify-between mb-2">
                    <View>
                        <Text className="text-white/80 text-sm font-medium">Welcome back,</Text>
                        <Text className="text-white text-2xl font-bold mt-1">
                            {user ? user.name : 'Guest'}
                        </Text>
                    </View>
                    <View className="bg-white/20 p-3 rounded-full">
                        <Feather name="bell" size={24} color="#fff" />
                    </View>
                </View>
                <Text className="text-white/90 text-sm mt-2">
                    Ready to crush your fitness goals today?
                </Text>
            </LinearGradient>

            {/* Content Section */}
            <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 24 }}>
                <View className="flex-row items-center justify-between mb-4">
                    <Text className="text-xl font-bold" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>Discover Workouts</Text>
                    <View className="px-3 py-1 rounded-full" style={{ backgroundColor: theme === 'dark' ? 'rgba(171,139,255,0.08)' : undefined }}>
                        <Text className="font-semibold text-xs" style={{ color: theme === 'dark' ? '#AB8BFF' : '#030014' }}>
                            {itemsState.items?.length || 0} Available
                        </Text>
                    </View>
                </View>

                <FlatList
                    data={itemsState.items}
                    keyExtractor={(i) => i.id}
                    renderItem={({ item }) => (
                        <Card
                            item={item}
                            onPress={() => router.push(`/item/${item.id}` as any)}
                        />
                    )}
                    refreshControl={
                        <RefreshControl
                            refreshing={itemsState.loading}
                            onRefresh={onRefresh}
                            tintColor="#AB8BFF"
                            colors={['#AB8BFF']}
                        />
                    }
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            </View>
        </View>
    );
}
