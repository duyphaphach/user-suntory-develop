export const selectAuthenAddress = (state: any) => state.AuthenSlice?.address || null;
export const selectAuthenToken = (state: any) => state.AuthenSlice?.token || null;
export const selectCurrentWallet = (state: any) => state.AuthenSlice?.currentWallet;
export const selectApproveProcessing = (state: any) => state.AuthenSlice?.approveProcessing;
export const selectType = (state: any) => state.AuthenSlice?.type;
export const selectAccountCardano = (state: any) => state.AuthenSlice?.accountCardano;
export const selectChainIdCardano = (state: any) => state.AuthenSlice?.chainIdCardano;
