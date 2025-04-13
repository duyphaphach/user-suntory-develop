import { useTranslation } from 'next-i18next';

import { COIN, SELL_ORDER_STORE_STATUS } from '@common//constant';
import NfityButtonComponent from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import { useAppSelector } from '@common//customHook/store';
import { selectListCoinOfStoreActive } from 'redux/coin/selector';
import { selectIsUnlockTokenCustomize } from 'redux/preference/selector';
import { checkCurrencyValid } from 'utils/token';
import { BtnInvalid } from '../../nft/NftDetailButton/ActionsButton';
import { FEATURE_KEY } from '@common//constant/subcriptionPlan';
import { useCheckFeatureWithPlan } from '@common//customHook/useSubcriptionPlan';
import { Space } from 'antd';
import { NotForSale, SoldOut, EventEnded } from '../../nft/NftDetailButton';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';

const BoxDetailButton = ({
  boxData,
  token,
  toggleBuyNow,
  toggleConnectWalletModal,
  isUserAbleToBuy,
  hideBuyButton,
  bidEventStatus,
  type,
}: {
  boxData: any;
  token?: string;
  toggleBuyNow?: any;
  toggleConnectWalletModal?: any;
  isUserAbleToBuy?: boolean;
  hideBuyButton?: boolean;
  bidEventStatus?: any;
  type?: 'event' | 'box';
}) => {
  const { t } = useTranslation('common');
  const { sellOrder } = boxData || {};
  const { currencyKey, status: sellOrderStatus } = sellOrder || {};
  const isUnlockTokenCustomize = useAppSelector(selectIsUnlockTokenCustomize);
  const listCoinActive = useAppSelector(selectListCoinOfStoreActive);

  // case sell by store owner
  const isCurrencyValidSO = checkCurrencyValid({
    currencyKey,
    listCoinActive,
    isUnlockTokenCustomize,
  });
  const { enableFeature: enableFeatureCustomToken } = useCheckFeatureWithPlan({
    featureKey: FEATURE_KEY.CUSTOM_TOKEN,
    checkBoolean: true,
  });
  const isCurrencyValid =
    !(enableFeatureCustomToken === false && currencyKey !== COIN.nftify.key) &&
    isCurrencyValidSO &&
    sellOrderStatus !== SELL_ORDER_STORE_STATUS.BLOCKED;

  const renderBuyNowButton = () => {
    if (hideBuyButton) {
      return null;
    }
    if (
      sellOrderStatus === SELL_ORDER_STORE_STATUS.ACTIVE ||
      sellOrderStatus === SELL_ORDER_STORE_STATUS.CANCEL_PROCESSING ||
      sellOrderStatus === SELL_ORDER_STORE_STATUS.BLOCKED
    ) {
      // case on sale
      let BuyNowButton = (
        <NfityButtonComponent
          handleOnClick={token ? toggleBuyNow : toggleConnectWalletModal}
          data={{
            ...defaultButton,
            fontSize: 16,
          }}
          disabled={bidEventStatus !== AUCTION_EVENT_STATUS.LIVE}
        >
          {t('box.testYourLuck')}
        </NfityButtonComponent>
      );

      if (!isCurrencyValid) {
        BuyNowButton = <BtnInvalid tooltip={'resell.resellInvalid'} text="box.testYourLuck" />;
      }

      if (!isUserAbleToBuy) {
        BuyNowButton = <BtnInvalid tooltip={'whitelist.invalid'} text="box.testYourLuck" />;
      }

      return <div className="box-detail__buy--btn">{BuyNowButton}</div>;
    }

    if (sellOrderStatus === SELL_ORDER_STORE_STATUS.CLOSED && type !== 'event') {
      // case sold out for box detail
      return (
        <Space size={12} className="column-right__action">
          <SoldOut />
        </Space>
      );
    }
    if (
      type === 'event' &&
      (sellOrderStatus === SELL_ORDER_STORE_STATUS.CLOSED || sellOrderStatus === SELL_ORDER_STORE_STATUS.CANCELLED)
    ) {
      // for box event
      return (
        <>
          <Space size={12} className="column-right__action">
            <EventEnded />
          </Space>
        </>
      );
    }
    // case not for sale
    return (
      <Space size={12} className="column-right__action">
        <NotForSale />
      </Space>
    );
  };

  return renderBuyNowButton();
};

export default BoxDetailButton;
