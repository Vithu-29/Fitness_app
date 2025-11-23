import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { addFavourite } from '../../redux/slices/favouritesSlice';

export default function ItemDetail() {
    const params = useLocalSearchParams() as { id?: string };
    const id = params.id;
    const items = useAppSelector((s: any) => s.items.items) as any[];
    const item = items.find((it) => it.id === id);
    const dispatch = useAppDispatch();
    const router = useRouter();
    const theme = useAppSelector((s: any) => s.settings?.theme || 'light');

    if (!item) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme === 'dark' ? '#0B0B13' : '#FFFFFF' }}>
                <Text style={{ color: theme === 'dark' ? '#9CA3AF' : '#6B7280' }}>Item not found</Text>
            </View>
        );
    }

    const handleAddFav = () => {
        dispatch(addFavourite(item));
        Alert.alert('Saved', 'Added to favourites');
    };

    return (
        <ScrollView style={{ backgroundColor: theme === 'dark' ? '#0B0B13' : '#FFFFFF', flex: 1 }}>
            <Image source={{ uri: item.image }} className="w-full h-64" />
            <View style={{ padding: 16 }}>
                <Text style={{ fontSize: 22, fontWeight: '700', color: theme === 'dark' ? '#FFFFFF' : '#030014' }}>{item.title}</Text>
                <Text style={{ fontSize: 12, color: theme === 'dark' ? '#9CA3AF' : '#6B7280', marginTop: 8 }}>{item.status || item.category}</Text>
                <Text style={{ marginTop: 12, color: theme === 'dark' ? '#E5E7EB' : '#374151' }}>{item.description}</Text>

                <TouchableOpacity onPress={handleAddFav} style={{ marginTop: 16, backgroundColor: '#AB8BFF', paddingVertical: 12, borderRadius: 8, alignItems: 'center' }}>
                    <Text style={{ color: '#FFFFFF', fontWeight: '600' }}>Add to Favourites</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 12, alignItems: 'center' }}>
                    <Text style={{ color: theme === 'dark' ? '#AB8BFF' : '#030014' }}>Back</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
