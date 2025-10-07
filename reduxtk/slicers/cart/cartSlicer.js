import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    itemList: null,

};

const cartSlicer = createSlice({
    name: "cartSlicerController",
    initialState,
    reducers: {
        setItemList: (state, action) => {
            state.itemList = action.payload;
        },

    },
});

export const cartAction = cartSlicer.actions;
export default cartSlicer.reducer;