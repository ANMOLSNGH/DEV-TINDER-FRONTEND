import { createSlice } from "@reduxjs/toolkit";

const connectionslice = createSlice({
    name : 'connections',
    initialState : null,
    reducers : {
        addconnection : (state,action) => action.payload,
        removeconnection : () => null,
    }  
});

export const {addconnection,removeconnection}  =  connectionslice.actions;
export default connectionslice.reducer;