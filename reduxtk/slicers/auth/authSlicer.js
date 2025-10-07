import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    sendOtpResponse: null,
    matchOtpResponse: null,
};


const authSlicer = createSlice({
    name: "sendOtpSlicerController",
    initialState,
    reducers: {
        setSendOtpResponse: (state, action) => {
            state.sendOtpResponse = action.payload;
        },
        setMatchOtpResponse: (state, action) => {
            state.matchOtpResponse = action.payload;
        },
    },
});



export const authAction = authSlicer.actions;
export default authSlicer.reducer;