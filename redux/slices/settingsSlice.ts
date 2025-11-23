import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

type Theme = 'light' | 'dark';

type SettingsState = {
    theme: Theme;
};

const initialState: SettingsState = {
    theme: 'light',
};

const THEME_KEY = 'app_theme';

export const restoreTheme = createAsyncThunk('settings/restore', async () => {
    try {
        const raw = await AsyncStorage.getItem(THEME_KEY);
        return (raw as Theme) || 'light';
    } catch (e) {
        return 'light' as Theme;
    }
});

const slice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        setTheme(state, action: PayloadAction<Theme>) {
            state.theme = action.payload;
            AsyncStorage.setItem(THEME_KEY, action.payload);
        },
        toggleTheme(state) {
            const next = state.theme === 'light' ? 'dark' : 'light';
            state.theme = next;
            AsyncStorage.setItem(THEME_KEY, next);
        },
    },
    extraReducers: (builder) => {
        builder.addCase(restoreTheme.fulfilled, (s, action: PayloadAction<Theme>) => {
            s.theme = action.payload || 'light';
        });
    },
});

export const { setTheme, toggleTheme } = slice.actions;
export default slice.reducer;
