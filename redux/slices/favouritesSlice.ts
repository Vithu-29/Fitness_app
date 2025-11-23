import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FavItem = {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
    status?: string;
};

type FavouritesState = {
    items: FavItem[];
};

const initialState: FavouritesState = {
    items: [],
};

const slice = createSlice({
    name: 'favourites',
    initialState,
    reducers: {
        setFavourites(state, action: PayloadAction<FavItem[]>) {
            state.items = action.payload;
            AsyncStorage.setItem('fitbuddy_favs', JSON.stringify(state.items));
        },
        addFavourite(state, action: PayloadAction<FavItem>) {
            if (!state.items.find((i) => i.id === action.payload.id)) {
                state.items.push(action.payload);
                AsyncStorage.setItem('fitbuddy_favs', JSON.stringify(state.items));
            }
        },
        removeFavourite(state, action: PayloadAction<string>) {
            state.items = state.items.filter((i) => i.id !== action.payload);
            AsyncStorage.setItem('fitbuddy_favs', JSON.stringify(state.items));
        },
        restoreFavourites(state, action: PayloadAction<FavItem[]>) {
            state.items = action.payload;
        },
        clearFavourites(state) {
            state.items = [];
            AsyncStorage.removeItem('fitbuddy_favs');
        },
    },
});

export const { setFavourites, addFavourite, removeFavourite, restoreFavourites, clearFavourites } = slice.actions;
export default slice.reducer;
