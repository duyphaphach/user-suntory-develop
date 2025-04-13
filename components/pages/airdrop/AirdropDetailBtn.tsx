import { useTranslation } from 'next-i18next';

import { defaultButton } from '@common//constant/buttonConfig';
import NfityButtonComponent from '@components//Base/Button';
import { Space } from 'antd';
import { EventEnded } from '../nft/NftDetailButton';
import { BtnInvalid } from '../nft/NftDetailButton/ActionsButton';
import { AIRDROP_EVENT_STATUS } from '@common//constant/airdrop';

interface PropsType {
  data: any;
  token?: string;
  toggleClaim?: any;
  toggleConnectWalletModal?: any;
  isUserAbleToBuy?: boolean;
  hideBuyButton?: boolean;
  eventStatus?: any;
}

const AirdropDetailBtn = ({
  data,
  token,
  toggleClaim,
  toggleConnectWalletModal,
  isUserAbleToBuy,
  hideBuyButton,
  eventStatus,
}: PropsType) => {
  const { t } = useTranslation('common');

  const renderBuyNowButton = () => {
    if (hideBuyButton) {
      return null;
    }
    if (eventStatus === AIRDROP_EVENT_STATUS.COMING_SOON || eventStatus === AIRDROP_EVENT_STATUS.LIVE) {
      // case on sale
      let BuyNowButton = (
        <NfityButtonComponent
          handleOnClick={token ? toggleClaim : toggleConnectWalletModal}
          data={{
            ...defaultButton,
            fontSize: 16,
          }}
          disabled={eventStatus !== AIRDROP_EVENT_STATUS.LIVE}
        >
          {t('claim.cta')}
        </NfityButtonComponent>
      );

      if (!isUserAbleToBuy) {
        BuyNowButton = <BtnInvalid tooltip={'common.notWhitelisted'} text="claim.cta" />;
      }

      return <div className="box-detail__buy--btn">{BuyNowButton}</div>;
    }

    if (eventStatus === AIRDROP_EVENT_STATUS.ENDED || eventStatus === AIRDROP_EVENT_STATUS.CANCELLED) {
      return (
        <Space size={12} className="column-right__action">
          <EventEnded />
        </Space>
      );
    }

    return (
      <Space size={12} className="column-right__action">
        <EventEnded />
      </Space>
    );
  };

  return renderBuyNowButton();
};

export default AirdropDetailBtn;
