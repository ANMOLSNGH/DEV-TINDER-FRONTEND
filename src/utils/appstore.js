import { configureStore } from "@reduxjs/toolkit";
import userslice from './userslice.js';
import feedSlice from './feedstore.js';

const appstore = configureStore({
    reducer: {
        user: userslice,
        feed: feedSlice
    },
})

export default appstore;