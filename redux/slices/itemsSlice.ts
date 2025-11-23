import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchItems } from '../../services/mockService';

type Item = {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
    status?: string;
};

type ItemsState = {
    items: Item[];
    loading: boolean;
    error?: string | null;
};

const initialState: ItemsState = {
    items: [],
    loading: false,
    error: null,
};

export const loadItems = createAsyncThunk('items/load', async () => {
    const data = await fetchItems();
    return data as Item[];
});

const slice = createSlice({
    name: 'items',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadItems.pending, (s) => {
                s.loading = true;
            })
            .addCase(loadItems.fulfilled, (s, action) => {
                s.loading = false;
                s.items = action.payload;
            })
            .addCase(loadItems.rejected, (s, action) => {
                s.loading = false;
                s.error = action.error.message || 'Failed to load items';
            });
    },
});

export default slice.reducer;
