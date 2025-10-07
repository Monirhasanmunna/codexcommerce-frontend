import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    divisionList: null,
};


const divisionSlicer = createSlice({
    name: "divisionSlicerController",
    initialState,
    reducers: {
        setDivisionList: (state, action) => {
            state.divisionList = action.payload;
        },
    },
});

export const divisionAction = divisionSlicer.actions;
export default divisionSlicer.reducer;