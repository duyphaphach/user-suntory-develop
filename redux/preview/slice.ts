import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  previewMode: false,
};

export const previewSlice = createSlice({
  name: 'previewSlice',
  initialState,
  reducers: {
    setPreviewMode: (state, action) => ({
      ...state,
      previewMode: action.payload,
    }),
  },
});

export const { setPreviewMode } = previewSlice.actions;

export default previewSlice.reducer;
