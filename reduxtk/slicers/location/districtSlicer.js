import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    districtList: null,
};


const districtSlicer = createSlice({
    name: "districtSlicerController",
    initialState,
    reducers: {
        setDistrictList: (state, action) => {
            state.districtList = action.payload;
        },
    },
});

export const districtAction = districtSlicer.actions;
export default districtSlicer.reducer;