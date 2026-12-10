import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    plan : "null",
};

const selectedPlanSlice = createSlice({
    name : "selectedPlan",
    initialState,
    reducers: {
        setSelectedPlan: (state,action)=>{
            state.plan = action.payload;
        },
    },
});

export const {setSelectedPlan}=selectedPlan.actions;
export default selectedPlan.reducer;