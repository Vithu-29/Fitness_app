import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useAppSelector } from '../redux/hooks';

export default function Card({ item, onPress }: { item: any; onPress?: () => void }) {
    const iconName = item.category === 'exercise' ? 'activity' : 'heart';
    const theme = useAppSelector((s: any) => s.settings?.theme || 'light');

    return (
        <TouchableOpacity onPress={onPress} className="rounded-xl overflow-hidden shadow mb-4" style={{ backgroundColor: theme === 'dark' ? '#0F0D23' : '#FFFFFF' }}>
            <Image source={{ uri: item.image }} className="w-full h-40" />
            <View className="p-4">
                <View className="flex-row items-center justify-between">
                    <Text className="text-lg font-semibold" style={{ color: theme === 'dark' ? '#FFFFFF' : '#030014' }}>{item.title}</Text>
                    <Feather name={iconName as any} size={18} color="#AB8BFF" />
                </View>
                <Text className="text-sm mt-1" style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>{item.status || item.category}</Text>
                <Text numberOfLines={2} className="text-sm mt-2" style={{ color: theme === 'dark' ? '#E5E7EB' : '#374151' }}>{item.description}</Text>
            </View>
        </TouchableOpacity>
    );
}
