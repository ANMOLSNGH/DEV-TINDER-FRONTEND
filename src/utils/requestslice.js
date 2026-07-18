import { createSlice } from "@reduxjs/toolkit";

const requestslice = createSlice({
    name: 'requests',
    initialState: null,
    reducers: {
        addrequest: (state, action) => action.payload,
        removerequest: (state, action) => {
            // Remove a single request by _id after accepting/rejecting
            return state.filter((req) => req._id !== action.payload);
        },
    }
});

export const { addrequest, removerequest } = requestslice.actions;
export default requestslice.reducer;



