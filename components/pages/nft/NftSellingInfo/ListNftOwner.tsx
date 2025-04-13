import { Avatar, Col, Row, Tooltip } from 'antd';
import InfiniteScroll from 'react-infinite-scroller';
import { isEmpty } from 'lodash';

import NfityButtonComponent from '@components//Base/Button';
import { useTranslation } from 'react-i18next';
import EllipsisText from '@components//EllipsisText';
import { convertAddressToDisplayValue, formatCommaNumber, formatEmail, getLinkImgUrl } from 'utils';
import AvatarVerifyIcon from 'public/svg/avatar_verify_icon';
import { useAppSelector } from '@common//customHook/store';
import { selectFirstOwnerNftIsSelling, selectListOwnerNft } from 'redux/nft/selector';
import { CURRENT_WALLET, NFT_RESELL_STATUS, RESELL_ORDER_STATUS, USER_ROLE } from '@common//constant';
import { selectIsUnlockResell, selectIsUnlockTokenCustomize } from 'redux/preference/selector';
import DefaultAvatarStoreOwner from 'public/svg/default_avatar.svg';
import { useWeb3React } from '@web3-react/core';
import useListOwner, { searchPaging } from './useListOwner';
import { buttonBuyResell } from '@common//constant/buttonConfig';
import { selectListCoinOfStoreActive } from 'redux/coin/selector';
import { checkCurrencyValid } from 'utils/token';
import { BtnInvalid } from '../NftDetailButton/ActionsButton';
import { useRouter } from 'next/router';
import { SELL_ORDER_STORE_STATUS } from '@common//constant';

const ListNftOwner = ({
  nft,
  token,
  toggleBuyNowFromResell,
  toggleConnectWalletModal,
  useResellInsteadDefault,
}: {
  nft: any;
  token?: string;
  toggleBuyNowFromResell: any;
  toggleConnectWalletModal: any;
  useResellInsteadDefault?: boolean;
}) => {
  const router = useRouter();
  const { t } = useTranslation('common');
  const { account } = useWeb3React();
  const nftId = nft?._id;
  const listOwner = useAppSelector(selectListOwnerNft(nftId));
  const isUnlockResell = useAppSelector(selectIsUnlockResell);
  const firstOwnerNftIsSelling = useAppSelector(selectFirstOwnerNftIsSelling(nftId));
  const isUnlockTokenCustomize = useAppSelector(selectIsUnlockTokenCustomize);
  const listCoinActive = useAppSelector(selectListCoinOfStoreActive);
  const { onFetchListOwner } = useListOwner(nftId, true);
  const { hasMore, searchLimit, records: listOwnerDataShow = [] } = listOwner;

  const loadMore = () => {
    if (!!hasMore) {
      onFetchListOwner(searchLimit + searchPaging.limit);
    }
  };

  const renderBtnBuy = (item: any) => {
    const isInvalidSO = item?.resellStatus === SELL_ORDER_STORE_STATUS.BLOCKED;

    const numberOfCopiesAvailable = (item?.isStoreOwner ? item?.availableOfCopies : item?.numberOfCopies) || 0;

    if (
      isUnlockResell &&
      item.status === NFT_RESELL_STATUS.ONSALE &&
      !item.isStoreOwner &&
      !(useResellInsteadDefault && item?._id === firstOwnerNftIsSelling?._id && numberOwnerResell === 1)
    ) {
      if (item?.nftOrderResell?.status === RESELL_ORDER_STATUS.INVALID) {
        return <BtnInvalid size="small" tooltip={'resell.resellInvalid'} text="common.buy" placement="right" />;
      }
      const isCurrencyValid = checkCurrencyValid({
        currencyKey: item?.nftOrderResell?.currencyKey,
        listCoinActive,
        isUnlockTokenCustomize,
      });
      if (!isCurrencyValid || isInvalidSO) {
        return <BtnInvalid size="small" tooltip={'resell.resellInvalid'} text="common.buy" placement="right" />;
      }
      if (item?.networkAddress?.toLowerCase() === account?.toLowerCase()) {
        return <BtnInvalid size="small" tooltip={'resell.ownResellItemWarning'} text="common.buy" placement="right" />;
      }
      return (
        <NfityButtonComponent
          handleOnClick={token ? toggleBuyNowFromResell(item) : toggleConnectWalletModal}
          data={buttonBuyResell}
        >
          {t('common.buy')}
        </NfityButtonComponent>
      );
    }

    if (nft?.onBurnRedeem && item.isStoreOwner && numberOfCopiesAvailable > 0) {
      const burnRedeemUrlCode = nft?.sellOrder?.urlCode;
      return (
        <NfityButtonComponent
          handleOnClick={() => router.push(`/burn-redeem/${burnRedeemUrlCode}`)}
          data={buttonBuyResell}
        >
          {t('redeem.joinEvent')}
        </NfityButtonComponent>
      );
    }

    if (nft?.onAirdrop && item.isStoreOwner && numberOfCopiesAvailable > 0) {
      const airdropUrlCode = nft?.sellOrder?.urlCode;
      return (
        <NfityButtonComponent handleOnClick={() => router.push(`/airdrop/${airdropUrlCode}`)} data={buttonBuyResell}>
          {t('airdrop.joinEvent')}
        </NfityButtonComponent>
      );
    }

    return null;
  };

  const numberOwnerResell = listOwnerDataShow.filter(
    (item: any) => item.status === NFT_RESELL_STATUS.ONSALE && !item.isStoreOwner,
  ).length;

  const renderOwnerItemContent = (item: any, numberOfCopiesAvailable: any, currentResellOrder: any) => {
    if (item.status === NFT_RESELL_STATUS.ONSALE) {
      if (nft?.onBurnRedeem && item?.isStoreOwner) {
        return t('redeem.avaiEditionOnBurnRedeem', {
          availabel: formatCommaNumber(numberOfCopiesAvailable),
        });
      }

      if (nft?.onAirdrop && item?.isStoreOwner) {
        return t('airdrop.avaiEditionOnAirdrop', {
          availabel: formatCommaNumber(numberOfCopiesAvailable),
        });
      }

      if (!currentResellOrder?.currencyName || !currentResellOrder?.price) {
        return t('nft_detail.ownerNotForSale', {
          totalEdition: formatCommaNumber(numberOfCopiesAvailable),
        });
      }

      return t('nft_detail.ownerSellingEdition', {
        numberSelling: formatCommaNumber(currentResellOrder.saleQuantity - currentResellOrder.soldQuantity),
        totalEdition: formatCommaNumber(numberOfCopiesAvailable),
        price: `${formatCommaNumber(currentResellOrder.price)} ${currentResellOrder.currencyName}`,
      });
    } else {
      if (numberOfCopiesAvailable?.toString() === '1') {
        return t('nft_detail.ownerNotForSale1Edition', {
          totalEdition: formatCommaNumber(numberOfCopiesAvailable),
        });
      } else {
        return t('nft_detail.ownerNotForSale', {
          totalEdition: formatCommaNumber(numberOfCopiesAvailable),
        });
      }
    }
  };

  return (
    <div className="nft__list-owner">
      {isEmpty(listOwnerDataShow) ? null : (
        <div className="nft__list-owner__scroll-wrapper">
          <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore} useWindow={false} threshold={50}>
            {listOwnerDataShow.map((item: any) => {
              const currentResellOrder = item?.nftOrderResell || {};
              const numberOfCopiesAvailable =
                (item?.isStoreOwner ? item?.availableOfCopies : item?.numberOfCopies) || 0;

              return (
                <Row justify="space-between" align="middle" key={item._id} className="nft__list-owner__item w-100">
                  <Row align="middle" className="no-wrap nft__list-owner__item--left">
                    <Avatar size={40} src={getLinkImgUrl(item.avatarUrl, DefaultAvatarStoreOwner)} />
                    {item.isStoreOwner && (
                      <Tooltip title={t('nft_detail.storeOwner')}>
                        <span>
                          <AvatarVerifyIcon />
                        </span>
                      </Tooltip>
                    )}
                    <Col className="nft__list-owner__item__info">
                      {item.userName ? (
                        <EllipsisText text={item.userName} className="nft__list-owner__item__name" />
                      ) : (
                        <p className="nft__list-owner__item__name">
                          {item?.userRole === USER_ROLE.WEB3
                            ? formatEmail(item?.email)
                            : convertAddressToDisplayValue(item.networkAddress)}
                        </p>
                      )}
                      <p
                        className="nft__list-owner__item__content"
                        dangerouslySetInnerHTML={{
                          __html: renderOwnerItemContent(item, numberOfCopiesAvailable, currentResellOrder),
                        }}
                      />
                    </Col>
                  </Row>
                  {renderBtnBuy(item)}
                </Row>
              );
            })}
          </InfiniteScroll>
        </div>
      )}
    </div>
  );
};

export default ListNftOwner;
