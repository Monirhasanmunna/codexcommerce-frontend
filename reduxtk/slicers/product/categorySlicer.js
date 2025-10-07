import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    categoryList: null,
    infinityCategoryList: null
};


const categorySlicer = createSlice({
    name: "categorySlicerController",
    initialState,
    reducers: {
        setCategoryList: (state, action) => {
            state.categoryList = action.payload;
        },
        setInfinityCategoryList: (state, action) => {
            state.infinityCategoryList = action.payload;
        }
    },
});

export const categoryAction = categorySlicer.actions;
export default categorySlicer.reducer;