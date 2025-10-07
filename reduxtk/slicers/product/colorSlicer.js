import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    colorList: null,
};


const colorSlicer = createSlice({
    name: "colorSlicerController",
    initialState,
    reducers: {
        setColorList: (state, action) => {
            state.colorList = action.payload;
        },
    },
});

export const colorAction = colorSlicer.actions;
export default colorSlicer.reducer;