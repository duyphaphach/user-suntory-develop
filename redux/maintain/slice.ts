import { createSlice } from '@reduxjs/toolkit';

type state = {
  isMaintaining: boolean;
  remainTime: null | number;
  mainTainCoundownStart: boolean;
  hasInit: boolean;
};

const initialState: state = {
  isMaintaining: false,
  remainTime: null,
  mainTainCoundownStart: false,
  hasInit: false,
};

export const maintainSlice = createSlice({
  name: 'maintain',
  initialState,
  reducers: {
    getMaintainModeStart: (state) => ({
      ...state,
    }),
    getMaintainModeSuccess: (state, { payload }) => ({
      ...state,
      isMaintaining: payload,
      hasInit: true,
    }),
    getMaintainModeFailed: (state) => ({
      ...state,
      isMaintaining: false,
    }),
    setRemaintime: (state, { payload }) => ({
      ...state,
      remainTime: payload,
    }),
    setMainTainCountdownStart: (state, { payload }) => ({
      ...state,
      mainTainCoundownStart: payload,
    }),
    decreaseRemainTime: (state) => ({
      ...state,
      remainTime: state?.remainTime ? Number(state.remainTime) - 1 : null,
    }),
  },
});

export const {
  getMaintainModeStart,
  getMaintainModeSuccess,
  getMaintainModeFailed,
  setRemaintime,
  decreaseRemainTime,
  setMainTainCountdownStart,
} = maintainSlice.actions;

export default maintainSlice.reducer;
