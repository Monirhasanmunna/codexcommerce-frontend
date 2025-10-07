import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    quoteList: null,
    quoteMode: false,

};

const quoteSlicer = createSlice({
    name: "quoteSlicerController",
    initialState,
    reducers: {
        setQuoteList: (state, action) => {
            state.quoteList = action.payload;
        },
        setQuoteMode: (state, action) => {
            state.quoteMode = action.payload;
        }

    },
});

export const quoteAction = quoteSlicer.actions;
export default quoteSlicer.reducer;