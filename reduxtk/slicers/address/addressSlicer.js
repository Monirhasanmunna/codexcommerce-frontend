import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    addressList: null,
};


const addressSlicer = createSlice({
    name: "addressSlicerController",
    initialState,
    reducers: {
        setAddressList: (state, action) => {
            state.addressList = action.payload;
        },
    },
});

export const addressAction = addressSlicer.actions;
export default addressSlicer.reducer;