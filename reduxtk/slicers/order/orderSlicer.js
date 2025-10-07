import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    orderList: null,
    orderDetails: null,
};

const orderSlicer = createSlice({
    name: "orderSlicerController",
    initialState,
    reducers: {
        setOrderList: (state, action) => {
            state.orderList = action.payload;
        },
        setOrderDetails: (state, action) => {
            state.orderDetails = action.payload;
        },

    },
});

export const orderAction = orderSlicer.actions;
export default orderSlicer.reducer;