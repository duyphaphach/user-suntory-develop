import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activity: {
    records: [],
    total: 0,
  },
};
export const activitySlice = createSlice({
  name: 'activity',
  initialState,
  reducers: {
    getListActivityStart: (state, action) => ({
      ...state,
    }),
    getListActivitySuccess: (state, action) => {
      action.payload;
      return {
        ...state,
        activity: action.payload,
      };
    },
  },
});

export const { getListActivityStart, getListActivitySuccess } = activitySlice.actions;

export default activitySlice.reducer;
