import { configureStore } from "@reduxjs/toolkit";
import userslice from './userslice.js';
import feedSlice from './feedstore.js';
import connectionslice from "./connectionslice.js";
import requestslice from "./requestslice.js";

const appstore = configureStore({
    reducer: {
        user: userslice,
        feed: feedSlice,
        connection: connectionslice,
        requests: requestslice,
    },
})

export default appstore;