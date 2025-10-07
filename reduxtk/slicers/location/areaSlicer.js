import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    areaList: null,
};


const areaSlicer = createSlice({
    name: "areaSlicerController",
    initialState,
    reducers: {
        setAreaList: (state, action) => {
            state.areaList = action.payload;
        },
    },
});

export const areaAction = areaSlicer.actions;
export default areaSlicer.reducer;