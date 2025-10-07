import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    countryList: null,
};


const countrySlicer = createSlice({
    name: "countrySlicerController",
    initialState,
    reducers: {
        setCountryList: (state, action) => {
            state.countryList = action.payload;
        },
    },
});

export const countryAction = countrySlicer.actions;
export default countrySlicer.reducer;