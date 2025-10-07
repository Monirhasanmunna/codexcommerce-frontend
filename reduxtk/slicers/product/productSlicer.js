import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    productList: null,
    infinityAllProductList: null,
    categoryWiseInfinityProductList: null,
};


const productSlicer = createSlice({
    name: "productSlicerController",
    initialState,
    reducers: {
        setProductList: (state, action) => {
            state.productList = action.payload;
        },
        setCategoryWiseInfinityProductList: (state, action) => {
            const data = action.payload;
            const categoryId = action.payload.category_id;
            state.categoryWiseInfinityProductList = {...state.categoryWiseInfinityProductList, [categoryId]: data};
        },
        setInfinityAllProductList: (state, action) => {
            state.infinityAllProductList = action.payload;
        }
    },
});

export const productAction = productSlicer.actions;
export default productSlicer.reducer;