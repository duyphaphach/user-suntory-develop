import { Spin } from 'antd';
import useVerifyCode from '../ConnectWallet/hooks/useVerifyCode';
import { ArrowLeftOutlined } from '@ant-design/icons';
import OtpInput from 'react-otp-input';
import { useTranslation } from 'react-i18next';
import cx from 'classnames';
import { FC, useEffect, useState } from 'react';
import { postWeb2GetOtpApi } from 'services/Authentication';
import { selectChainId } from 'redux/preference/selector';
import { useAppSelector } from '@common//customHook/store';
import { VERIFY_CODE_TYPE } from '@common//constant';

const VerifyOTP: FC<{
  initialEmail?: string;
  callbackSuccess: any;
  disableLogin?: boolean;
  onBack: () => void;
  className?: string;
}> = ({ initialEmail, callbackSuccess, disableLogin, onBack, className }) => {
  const { t } = useTranslation();
  const timeCount = 60;
  const chainId: number = useAppSelector(selectChainId);
  const { onVerifyCode, onVerifyCodeAndLogin, isLoading } = useVerifyCode();
  const [isDisableBtn, setIsDisableBtn] = useState(true);
  const [email, setEmail] = useState(initialEmail || '');
  const [otp, setOtp] = useState('');
  const [count, setCount] = useState(timeCount);

  useEffect(() => {
    if (count === 0) {
      setIsDisableBtn(false);
      return;
    }

    const timer = setInterval(() => {
      setCount((prevCount) => prevCount - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [count]);

  const handleGetOtp = async (email: string, chainId: number | undefined, callback?: any) => {
    const data = await postWeb2GetOtpApi({
      email,
      chainId,
      type: disableLogin ? VERIFY_CODE_TYPE.TRANSFER : VERIFY_CODE_TYPE.LOGIN,
    });
    if (data?.meta?.code === 0) {
      setEmail(email);
      callback && callback();
    }
  };

  const handleResendCode = async () => {
    if (!isDisableBtn) {
      setCount(timeCount);
      await handleGetOtp(email, chainId, setIsDisableBtn(true));
    }
  };

  useEffect(() => {
    if (otp.length === 6) {
      if (disableLogin) {
        onVerifyCode({ email, code: otp }, callbackSuccess);
      } else {
        onVerifyCodeAndLogin({ email, code: otp }, callbackSuccess);
      }
    }
  }, [otp, disableLogin]);

  return (
    <Spin spinning={isLoading}>
      <div className={cx('verify-otp-warper', className)}>
        <div className="verify-title">
          <div className="verify-back" onClick={onBack}>
            <ArrowLeftOutlined />
          </div>
          <span className="title">{t('login.verifyEmail')}</span>
        </div>
        <br></br>
        <div
          dangerouslySetInnerHTML={{
            __html: t('header.verify_des', { email: email }),
          }}
          className="description-verify"
        ></div>
        <br></br>
        <OtpInput className="otp-input" value={otp} onChange={setOtp} numInputs={6} isInputNum={true} />
        <br></br>
        <div
          dangerouslySetInnerHTML={{
            __html: t('header.note_title'),
          }}
          className="note-title"
        ></div>
        <ul>
          <li>
            <span>{t('header.note_1')}</span>
          </li>
          <li>
            <span>{t('header.note_2')}</span>
          </li>
          <li>
            <span>{t('header.note_3')}</span>
          </li>
          <li>
            <span>{t('header.note_4')}</span>
          </li>
        </ul>
        <div className={cx('resend-email', { disabled: isDisableBtn })} onClick={handleResendCode}>
          <span>{t('header.resend_code')}</span>
          {isDisableBtn && <div>&nbsp;{`( ${count} s )`}</div>}
        </div>
      </div>
    </Spin>
  );
};

export default VerifyOTP;
