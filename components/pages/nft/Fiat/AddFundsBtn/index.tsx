import { LANGUAGE } from '@common//constant';
import { buttonSecondary } from '@common//constant/buttonConfig';
import NfityButtonComponent from '@components//Base/Button';
import { useWeb3React } from '@web3-react/core';
import { Space } from 'antd';
import { useRouter } from 'next/router';
import CardIcon from 'public/svg/visa_card.svg';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getMoonpayDataApi } from 'services/fiat';
import { openInNewTab } from 'utils';

interface AddFundsProps {
  data?: any;
}

const baseUrl = process.env.NEXT_PUBLIC_MOONPAY_BASE_URL || '';

const AddFundsBtn = ({ data }: AddFundsProps) => {
  const { t } = useTranslation('common');
  const { account, chainId } = useWeb3React();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const isJpLocale = router.locale === LANGUAGE.JP;

  const directToMoonpay = (url: string) => {
    setTimeout(() => openInNewTab(url));
  };

  const getMoonpayData = async () => {
    try {
      const res = await getMoonpayDataApi({ moonpayKey: data, walletAddress: account, chainId });
      if (res?.meta?.code === 0) {
        const url = res?.data?.urlWithSignature;
        directToMoonpay(url);
      } else {
        directToMoonpay(baseUrl);
      }
      setLoading(false);
    } catch (e) {
      console.log('e :>> ', e);
      setLoading(false);
      directToMoonpay(baseUrl);
    }
  };

  const handleClick = () => {
    setLoading(true);
    getMoonpayData();
  };

  return (
    <NfityButtonComponent
      data={{
        ...buttonSecondary,
        fontSize: 16,
      }}
      type="button"
      className="button-submit w-100"
      handleOnClick={handleClick}
      disabled={loading}
    >
      <Space size={4}>
        {isJpLocale && <img src={CardIcon} alt="Card" />}
        <div>{t('fiat.addFunds')}</div>
        {!isJpLocale && <img src={CardIcon} alt="Card" />}
      </Space>
    </NfityButtonComponent>
  );
};

export default AddFundsBtn;
