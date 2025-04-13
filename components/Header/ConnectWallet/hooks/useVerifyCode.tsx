import { CURRENT_WALLET } from '@common//constant';
import { useAppDispatch } from '@common//customHook/store';
import { useState } from 'react';
import { loginSuccess, setCurrentWallet } from 'redux/home/slice';

import { postWeb2VerifyOtpAndLoginApi, postWeb2VerifyOtpApi } from 'services/Authentication';

export type LoginOtpParam = {
  email: string;
  code: string;
};

const useVerifyCode = () => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const onVerifyCode = async (data: LoginOtpParam, callback?: any) => {
    try {
      setIsLoading(true);
      dispatch(setCurrentWallet(CURRENT_WALLET.WEB2));
      const response = await postWeb2VerifyOtpApi(data);
      if (response?.meta?.code === 0) {
        callback && callback();
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };

  const onVerifyCodeAndLogin = async (data: LoginOtpParam, callback?: any) => {
    try {
      setIsLoading(true);
      dispatch(setCurrentWallet(CURRENT_WALLET.WEB2));
      const response = await postWeb2VerifyOtpAndLoginApi(data);
      if (response?.data?.token) {
        dispatch(
          loginSuccess({
            address: response?.data?.address,
            token: response?.data?.token,
          }),
        );
        setTimeout(() => {
          setIsLoading(false);
        }, 500);
        callback && callback();
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };

  return { onVerifyCode, onVerifyCodeAndLogin, isLoading };
};

export default useVerifyCode;
