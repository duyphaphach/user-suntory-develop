import { Space, Tooltip } from 'antd';
import { useTranslation } from 'next-i18next';
import { useWeb3React } from '@web3-react/core';

import {
  COIN,
  CURRENCY,
  CURRENCY_KEY,
  CURRENT_WALLET,
  SELL_ORDER_STATUS,
  SELL_ORDER_STORE_STATUS,
  SELL_STATUS,
} from '@common//constant';
import NfityButtonComponent from '@components//Base/Button';
import { buttonSecondary, defaultButton } from '@common//constant/buttonConfig';
import { useAppSelector } from '@common//customHook/store';
import { selectListCoinOfStoreActive, selectTokenAddress } from 'redux/coin/selector';
import { isNativeToken } from 'utils/helpers';
import { selectIsUnlockTokenCustomize } from 'redux/preference/selector';
import { checkCurrencyValid } from 'utils/token';
import { AUCTION_EVENT_STATUS, SELL_ORDER_TYPE } from '@common//constant/auction';
import { BtnInvalid, ButtonDisabled } from './ActionsButton';
import { FEATURE_KEY } from '@common//constant/subcriptionPlan';
import { useCheckFeatureWithPlan } from '@common//customHook/useSubcriptionPlan';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import { selectAccountCardano } from 'redux/home/selector';
import { selectListOwnerNft } from 'redux/nft/selector';

export const NotForSale = () => {
  const { t } = useTranslation('common');
  return <div className="nft__information__btn--not-for-sale">{t('nft_detail.notForSale')}</div>;
};

export const SoldOut = () => {
  const { t } = useTranslation('common');
  return <div className="nft__information__btn--not-for-sale">{t('common.soldOut')}</div>;
};

export const EventEnded = () => {
  const { t } = useTranslation('common');
  return <div className="nft__information__btn--event-ended">{t('box.ended')}</div>;
};

const NftDetailButton = ({
  nft,
  token,
  toggleBuyNow,
  toggleConnectWalletModal,
  toggleMakeOffer,
  isUnlockResell,
  firstOwnerNftIsSelling,
  toggleBid,
  bidEventStatus,
  isUserAbleToBuy,
  hideBuyButton,
  isCardanoChain,
}: {
  nft: any;
  token?: string;
  toggleBuyNow?: any;
  toggleConnectWalletModal?: any;
  toggleMakeOffer?: any;
  isUnlockResell?: any;
  firstOwnerNftIsSelling?: any;
  toggleBid?: any;
  bidEventStatus?: any;
  isUserAbleToBuy?: boolean;
  hideBuyButton?: boolean;
  isCardanoChain?: boolean;
}) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);
  const { account } = useWeb3React();
  const accountCardano = useAppSelector(selectAccountCardano);
  const { sellOrder, sellStatus, onAirdrop, onBurnRedeem, sellOrderResell } = nft || {};
  const currentSO = onAirdrop || onBurnRedeem ? sellOrderResell?.[0] : sellOrder;
  const { currencyKey, type } = currentSO || {};
  const { status: statusSO, urlCode } = sellOrder || {};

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
    statusSO !== SELL_ORDER_STORE_STATUS.BLOCKED;

  const renderBuyNowButton = () => {
    if (hideBuyButton) {
      return null;
    }

    let BuyNowButton = (
      <NfityButtonComponent
        handleOnClick={token ? toggleBuyNow : toggleConnectWalletModal}
        disabled={currentWallet === CURRENT_WALLET.WEB2 && nft?.sellOrder?.currencyKey === CURRENCY_KEY.TETHER_COIN}
        data={{
          ...defaultButton,
          fontSize: 16,
        }}
      >
        {t('nft_detail.button_buy_now')}
      </NfityButtonComponent>
    );

    if (!isCurrencyValid) {
      BuyNowButton = <BtnInvalid tooltip={'resell.resellInvalid'} />;
    }

    if (!isUserAbleToBuy) {
      BuyNowButton = <BtnInvalid tooltip={'whitelist.invalid'} />;
    }

    return (
      <Space size={12} className="column-right__action">
        {BuyNowButton}

        {/* {offerMode && !isNativeToken(tokenAddress) && isCurrencyValid && (
          <NfityButtonComponent
            className="nft__information__btn--offer"
            handleOnClick={token ? toggleMakeOffer : toggleConnectWalletModal}
            data={{
              ...buttonSecondary,
            }}
          >
            {t('nft_detail.button_make_offer')}
          </NfityButtonComponent>
        )}
        {!onAirdrop && !onBurnRedeem && offerMode && !isNativeToken(tokenAddress) && !isCurrencyValid && (
          <BtnInvalid ghostBtn text="nft_detail.button_make_offer" tooltip="resell.resellInvalid" />
        )} */}
      </Space>
    );
  };

  const renderBtn = () => {
    if (!firstOwnerNftIsSelling && sellStatus === SELL_STATUS.ON_SALE && type === SELL_ORDER_TYPE.TIME_AUCTION) {
      return (
        <Space size={12} className="column-right__action">
          {bidEventStatus === AUCTION_EVENT_STATUS.LIVE && (
            <>
              {isCurrencyValid ? (
                <NfityButtonComponent
                  handleOnClick={token ? toggleBid : toggleConnectWalletModal}
                  data={{
                    ...defaultButton,
                    fontSize: 16,
                  }}
                >
                  {t('bid.placeBid')}
                </NfityButtonComponent>
              ) : (
                <BtnInvalid text="bid.placeBid" tooltip="resell.resellInvalid" />
              )}
            </>
          )}
          {(bidEventStatus === AUCTION_EVENT_STATUS.COMING_SOON ||
            bidEventStatus === AUCTION_EVENT_STATUS.SELECTING) && <ButtonDisabled text={t('bid.placeBid')} />}
          {bidEventStatus === AUCTION_EVENT_STATUS.ENDED && <NotForSale />}
        </Space>
      );
    }

    if (nft?.status === SELL_ORDER_STATUS.ON_SALE) {
      return renderBuyNowButton();
    } else if (isUnlockResell && firstOwnerNftIsSelling) {
      // case resell
      const isCurrencyValid = checkCurrencyValid({
        currencyKey: firstOwnerNftIsSelling?.nftOrderResell?.currencyKey,
        listCoinActive,
        isUnlockTokenCustomize,
      });
      if (!isCurrencyValid) {
        // case user put on sale resell but the currency key is now deactive and store not unlock feature customize token
        return <BtnInvalid tooltip={'resell.resellInvalid'} />;
      }
      if (
        (!isCardanoChain && firstOwnerNftIsSelling?.networkAddress?.toLowerCase() === account?.toLowerCase()) ||
        (isCardanoChain && firstOwnerNftIsSelling?.networkAddress?.toLowerCase() === accountCardano?.toLowerCase())
      ) {
        // case current account is user resell
        return (
          <Tooltip title={t('resell.ownResellItemWarning')} placement="top">
            <Space size={12} className="column-right__action">
              <NfityButtonComponent
                handleOnClick={token ? toggleBuyNow : toggleConnectWalletModal}
                data={{
                  background: 'var(--color_btn_disable) !important',
                  color: 'var(--color_btn_text_disable) !important',
                  buttonType: 'primary',
                  fontSize: 16,
                }}
                disabled
                className="prevent-click"
              >
                {t('nft_detail.button_buy_now')}
              </NfityButtonComponent>
            </Space>
          </Tooltip>
        );
      }
      if (token && ((!isCardanoChain && !account) || (isCardanoChain && !accountCardano))) {
        return null;
      }

      return (
        <Space size={12} className="column-right__action">
          <NfityButtonComponent
            handleOnClick={token ? toggleBuyNow : toggleConnectWalletModal}
            data={{
              ...defaultButton,
              fontSize: 16,
            }}
          >
            {t('nft_detail.button_buy_now')}
          </NfityButtonComponent>
        </Space>
      );
    } else if (
      // case sold out: not include burn redeem and airdrop
      nft?.sellOrder?.status === SELL_ORDER_STATUS.SOLD_OUT &&
      nft?.sellOrder?.type !== SELL_ORDER_TYPE.BURN_REDEEM_NFT &&
      nft?.sellOrder?.type !== SELL_ORDER_TYPE.AIRDROP_NFT
    ) {
      return (
        <Space size={12} className="column-right__action">
          <SoldOut />
        </Space>
      );
    } else {
      return (
        <Space size={12} className="column-right__action">
          <NotForSale />
        </Space>
      );
    }
  };

  if (onBurnRedeem && isEmpty(sellOrderResell)) {
    return (
      <NfityButtonComponent
        handleOnClick={() => {
          router.push(`/burn-redeem/${urlCode}`);
        }}
        data={{
          ...defaultButton,
          fontSize: 16,
        }}
      >
        {t('redeem.joinEvent')}
      </NfityButtonComponent>
    );
  }

  if (onAirdrop && isEmpty(sellOrderResell)) {
    return (
      <NfityButtonComponent
        handleOnClick={() => {
          router.push(`/airdrop/${urlCode}`);
        }}
        data={{
          ...defaultButton,
          fontSize: 16,
        }}
      >
        {t('airdrop.joinAirdropEvent')}
      </NfityButtonComponent>
    );
  }

  return renderBtn();
};

export default NftDetailButton;
