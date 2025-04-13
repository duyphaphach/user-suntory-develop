import { useTranslation } from 'next-i18next';

import { defaultButton } from '@common//constant/buttonConfig';
import NfityButtonComponent from '@components//Base/Button';
import { Space } from 'antd';
import { BURN_REDEEM_STATUS } from '@common//constant/burn-redeem';
import { BtnInvalid } from '@components//pages/nft/NftDetailButton/ActionsButton';
import { EventEnded } from '@components//pages/nft/NftDetailButton';

interface PropsType {
  token?: string;
  toggleClaim?: any;
  toggleConnectWalletModal?: any;
  isUserAbleToBuy?: boolean;
  hideBuyButton?: boolean;
  eventStatus?: any;
}

const BurnRedeemDetailBtn = ({
  token,
  toggleClaim,
  toggleConnectWalletModal,
  isUserAbleToBuy,
  hideBuyButton,
  eventStatus,
}: PropsType) => {
  const { t } = useTranslation('common');

  if (hideBuyButton) {
    return null;
  }

  if (eventStatus === BURN_REDEEM_STATUS.COMING_SOON || eventStatus === BURN_REDEEM_STATUS.LIVE) {
    // case on sale
    let BuyNowButton = (
      <NfityButtonComponent
        handleOnClick={token ? toggleClaim : toggleConnectWalletModal}
        data={{
          ...defaultButton,
          fontSize: 16,
        }}
        disabled={eventStatus !== BURN_REDEEM_STATUS.LIVE}
      >
        {t('redeem.burnToRedeem')}
      </NfityButtonComponent>
    );

    if (!isUserAbleToBuy) {
      BuyNowButton = <BtnInvalid tooltip={'common.notWhitelisted'} text="redeem.burnToRedeem" />;
    }

    return <div className="box-detail__buy--btn">{BuyNowButton}</div>;
  }

  return (
    <Space size={12} className="column-right__action">
      <EventEnded />
    </Space>
  );
};

export default BurnRedeemDetailBtn;
