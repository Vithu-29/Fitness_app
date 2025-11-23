import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import Card from '../../components/Card';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { removeFavourite } from '../../redux/slices/favouritesSlice';

export default function Favourites() {
    const favs = useAppSelector((s) => (s as any).favourites.items) as any[];
    const dispatch = useAppDispatch();
    const theme = useAppSelector((s: any) => s.settings?.theme || 'light');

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
                        <Text className="text-white/80 text-sm font-medium">Your Collection</Text>
                        <Text className="text-white text-2xl font-bold mt-1">
                            Favourites ❤️
                        </Text>
                    </View>
                    <View className="bg-white/20 p-3 rounded-full">
                        <Feather name="heart" size={24} color="#fff" />
                    </View>
                </View>
                <Text className="text-white/90 text-sm mt-2">
                    {favs.length === 0
                        ? 'Start building your collection'
                        : `${favs.length} saved ${favs.length === 1 ? 'workout' : 'workouts'}`}
                </Text>
            </LinearGradient>

            {/* Content Section */}
            <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 24 }}>
                {favs.length === 0 ? (
                    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
                        <View className="p-6 rounded-full mb-4" style={{ backgroundColor: theme === 'dark' ? 'rgba(171,139,255,0.08)' : undefined }}>
                            <Feather name="heart" size={48} color="#AB8BFF" />
                        </View>
                        <Text className="text-xl font-bold mb-2 text-center" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>
                            No Favourites Yet
                        </Text>
                        <Text className="text-center" style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>
                            Browse workouts on the Home screen and tap the heart icon to save them here
                        </Text>
                    </View>
                ) : (
                    <>
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-xl font-bold" style={{ color: theme === 'dark' ? '#FFFFFF' : '#111827' }}>Saved Workouts</Text>
                            <View className="px-3 py-1 rounded-full" style={{ backgroundColor: theme === 'dark' ? 'rgba(171,139,255,0.08)' : undefined }}>
                                <Text className="font-semibold text-xs" style={{ color: theme === 'dark' ? '#AB8BFF' : '#030014' }}>
                                    {favs.length} {favs.length === 1 ? 'Item' : 'Items'}
                                </Text>
                            </View>
                        </View>

                        <FlatList
                            data={favs}
                            keyExtractor={(i) => i.id}
                            renderItem={({ item }) => (
                                <View className="mb-4">
                                    <Card item={item} />
                                    <LinearGradient
                                        colors={['#FF4D4D', '#FF0000']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        className="rounded-xl shadow-sm mt-2"
                                    >
                                        <TouchableOpacity
                                            onPress={() => dispatch(removeFavourite(item.id))}
                                            className="py-3 flex-row justify-center items-center rounded-xl"
                                        >
                                            <Feather name="trash-2" size={16} color="#fff" />
                                            <Text className="text-white font-semibold ml-2">
                                                Remove from Favourites
                                            </Text>
                                        </TouchableOpacity>
                                    </LinearGradient>
                                </View>
                            )}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        />
                    </>
                )}
            </View>
        </View>
    );
}
