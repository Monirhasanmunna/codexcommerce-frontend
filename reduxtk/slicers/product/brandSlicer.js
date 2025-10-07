import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    brandList: null,
};


const brandSlicer = createSlice({
    name: "brandSlicerController",
    initialState,
    reducers: {
        setBrandList: (state, action) => {
            state.brandList = action.payload;
        },
    },
});

export const brandAction = brandSlicer.actions;
export default brandSlicer.reducer;