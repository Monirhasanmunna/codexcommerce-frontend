import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    bannerList: null,
};


const bannerSlicer = createSlice({
    name: "bannerSlicerController",
    initialState,
    reducers: {
        setBannerList: (state, action) => {
            state.bannerList = action.payload;
        },
    },
});

export const bannerAction = bannerSlicer.actions;
export default bannerSlicer.reducer;