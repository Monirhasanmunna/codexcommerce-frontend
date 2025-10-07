import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    searchList: null,
    infinitySeachList: null,
    suggestionsList: null,
};


const searchSlicer = createSlice({
    name: "searchSlicerController",
    initialState,
    reducers: {
        setSearchList: (state, action) => {
            state.searchList = action.payload;
        },
        setSuggestionsList: (state, action) => {
            state.suggestionsList = action.payload;
        },
        setInfinitySearchList: (state, action) => {
            state.infinitySeachList = action.payload;
        }
    },
});

export const searchAction = searchSlicer.actions;
export default searchSlicer.reducer;