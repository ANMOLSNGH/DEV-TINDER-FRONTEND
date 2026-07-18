
import { createSlice } from '@reduxjs/toolkit';


const feedslice = createSlice({
    name: 'feeds',
    initialState: null,
    reducers: {
        addfeed: (state, action) => {
            return action.payload;
        },
        removefeed: (state, action) => { 
            const newstate = state.filter((store) => store._id !== action.payload);
            return newstate;
        }
    }
});
export const { addfeed, removefeed } = feedslice.actions;
export default feedslice.reducer;
