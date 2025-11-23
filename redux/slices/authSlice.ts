import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { findUser } from '../../services/mockService';

type User = { id: string; username: string; name: string } | null;

type AuthState = {
    user: User;
    loading: boolean;
    error?: string | null;
};

const initialState: AuthState = {
    user: null,
    loading: false,
    error: null,
};

export const login = createAsyncThunk('auth/login', async ({ username, password }: { username: string; password: string }) => {
    const user = await findUser(username, password);
    if (!user) throw new Error('Invalid credentials');
    return { id: user.id, username: user.username, name: user.name };
});

export const restoreSession = createAsyncThunk('auth/restore', async () => {
    const raw = await AsyncStorage.getItem('fitbuddy_user');
    return raw ? JSON.parse(raw) : null;
});

const slice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout(state) {
            state.user = null;
            state.error = null;
            AsyncStorage.removeItem('fitbuddy_user');
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (s) => {
                s.loading = true;
                s.error = null;
            })
            .addCase(login.fulfilled, (s, action: PayloadAction<User>) => {
                s.loading = false;
                s.user = action.payload;
                AsyncStorage.setItem('fitbuddy_user', JSON.stringify(action.payload));
            })
            .addCase(login.rejected, (s, action) => {
                s.loading = false;
                s.error = action.error.message || 'Login failed';
            })
            .addCase(restoreSession.fulfilled, (s, action) => {
                s.user = action.payload;
            });
    },
});

export const { logout } = slice.actions;
export default slice.reducer;
