import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';

const store = configureStore({
    reducer: {
        auth: authReducer // Changed from 'reducer' to 'auth'
    }
});

export default store;