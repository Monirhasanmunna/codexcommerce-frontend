import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    couponDetails: null,
};


const couponSlicer = createSlice({
    name: "couponSlicerController",
    initialState,
    reducers: {
        setCouponDetails: (state, action) => {
            state.couponDetails = action.payload;
        },
    },
});

export const couponAction = couponSlicer.actions;
export default couponSlicer.reducer;