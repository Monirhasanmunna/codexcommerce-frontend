import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    profileDetails: null,
};


const profileSlicer = createSlice({
    name: "profileSlicerController",
    initialState,
    reducers: {
        setProfileDetails: (state, action) => {
            state.profileDetails = action.payload;
        },
    },
});

export const profileAction = profileSlicer.actions;
export default profileSlicer.reducer;