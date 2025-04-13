import Link from 'next/link';
import ResponsiveImage from '@components//ResponsiveImage';
import EllipsisText from '@components//EllipsisText';
import RenderEditionText from '@components//ListItem/RenderEditionText';
import RenderPriceInfo from '@components//ListItem/RenderPriceInfo';
import { useTranslation } from 'react-i18next';
import CountDown from '@components//pages/nft/Bid/BidInfo/CountDown';
import { getHasHighestBid, getImgByTheme } from 'utils';
import ViewPlay from '@components//Base/ViewPlay';
import { NFT_FORMAT } from '@common//constant';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectThemeType } from 'redux/config/selector';
import { renderNFTEdition } from '@components//pages/profile/myNFT';
import { CountDownOpenDate, NftRankItem } from '@components//pages/profile/myNFT/MyNftCard';
import { WEB_URL } from '@common//constant/url';
import { NftCardProps } from '@common//constant/type';
import RenderInfoItem from '@components//ListItem/RenderInfoItem';
import { getListAirdropEventSuccess } from 'redux/airdrop/slice';
import { selectListAirdropComingSoon, selectListAirdropEnded, selectListAirdropLive } from 'redux/airdrop/selector';
import { EVENT_STATUS_ENUM, ListItemType, OPEN_IN_TEXT } from '@components//ListItem';
import { match } from 'ts-pattern';
import useItemList from '@components//ListItem/hooks/useItemList';
import {
  selectListBurnRedeemComingSoon,
  selectListBurnRedeemEnded,
  selectListBurnRedeemLive,
} from 'redux/burn-redeem/selector';
import { getListBurnRedeemSuccess } from 'redux/burn-redeem/slice';

const NftGameCard = ({
  item,
  isHistoryPage,
  price,
  sizes,
  isOnAuction,
  updateEventStatus,
  bidEventStatus,
  isMyNft,
  type,
  itemType,
  customRenderCardInfo,
}: NftCardProps) => {
  const { t } = useTranslation('common');

  const dispatch = useAppDispatch();

  const themeType = useAppSelector(selectThemeType);

  const {
    imageUrl,
    imageUrlS,
    imageUrlM,
    imageUrlL,
    name,
    sellOrder,
    fileType,
    rank,
    openDate,
    sellOrderId,
    eventStatus,
    endDate,
  } = item || {};

  const hasHighestBid = getHasHighestBid(sellOrder);

  const imgUrl = getImgByTheme(imageUrl, themeType);

  const getItemListData = () =>
    match(itemType)
      .with(ListItemType.BURN_REDEEM, () => ({
        item,
        itemType,
        eventSelector: {
          comingSoon: selectListBurnRedeemComingSoon,
          live: selectListBurnRedeemLive,
          ended: selectListBurnRedeemEnded,
        },
        eventModifyAction: (data: any) => {
          dispatch(getListBurnRedeemSuccess(data));
        },
      }))
      .otherwise(() => ({
        item,
        itemType,
        eventSelector: {
          comingSoon: selectListAirdropComingSoon,
          live: selectListAirdropLive,
          ended: selectListAirdropEnded,
        },
        eventModifyAction: (data: any) => {
          dispatch(getListAirdropEventSuccess(data));
        },
      }));

  const { eventStatusEnum, updateStoreEventStatus } = useItemList(getItemListData());

  const handleUpdateEventStatus = (status: any) => {
    if (itemType && [(ListItemType.AIRDROP, ListItemType.BURN_REDEEM)].includes(itemType)) {
      updateStoreEventStatus();
      return;
    }

    if (updateEventStatus) {
      updateEventStatus(status);
    }
  };

  return (
    <>
      <div className="nft-game-card">
        <div className="nft-game-card__layer1"></div>
        <div className="nft-game-card__layer2"></div>
        <div className="nft-game-card__layer3"></div>
        <div className="nft-game-card__layer1-border"></div>
        <div className="nft-game-card__layer2-border"></div>
        <div className="nft-game-card__layer3-border"></div>
        <div className="nft-game-card__img">
          <div className="nft-game-card__img-child">
            <ResponsiveImage
              src={imgUrl}
              alt={name}
              imageUrlS={imageUrlS}
              imageUrlM={imageUrlM}
              imageUrlL={imageUrlL}
              sizes={sizes}
              hasWrapper
            />
            {fileType && [NFT_FORMAT.VIDEO, NFT_FORMAT.AUDIO].includes(fileType) && (
              <ViewPlay className="nft-game-card__play-btn" />
            )}
            {rank && <NftRankItem rank={rank} />}
          </div>
        </div>

        <div className="nft-game-card__info">
          {customRenderCardInfo ? (
            customRenderCardInfo
          ) : (
            <>
              <EllipsisText className="nft-game-card__name" text={name} />
              {match(itemType)
                .with(ListItemType.AIRDROP, () => <RenderInfoItem item={item} itemType={itemType} />)
                .with(ListItemType.BURN_REDEEM, () => <RenderInfoItem item={item} itemType={itemType} />)
                .otherwise(() => (
                  <>
                    {type !== 'claimed-nft' && (
                      <div className="nft-game-card__edition">
                        {!isMyNft ? (
                          <>
                            {isOnAuction ? (
                              <>{t(hasHighestBid ? 'bid.highestBid' : 'bid.minimunBid')} 1/1</>
                            ) : (
                              <RenderEditionText item={item} editionOnly={isHistoryPage} />
                            )}
                          </>
                        ) : (
                          <>
                            {renderNFTEdition(t, Number(item.total), type === 'box')}
                            {type === 'box' && isMyNft && (
                              <div
                                onClick={(e: any) => {
                                  e.stopPropagation();
                                }}
                              >
                                <Link href={`${WEB_URL.BOX_EVENT}/${sellOrderId}`}>
                                  <a className="my-box__view-content" target="_blank">
                                    {t('box.viewSeriresContent')}
                                  </a>
                                </Link>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )}
                    {!isMyNft && <RenderPriceInfo item={item} price={price} isGameCard hasHighestBid={hasHighestBid} />}
                  </>
                ))}
            </>
          )}
        </div>
      </div>

      {(isOnAuction || ([eventStatusEnum.LIVE, eventStatusEnum.COMING_SOON].includes(eventStatus) && endDate)) && (
        <CountDown
          className="nft-game-card__countdown"
          currentSellOrder={isOnAuction ? sellOrder : item}
          updateEventStatus={handleUpdateEventStatus}
          type="game-card"
          eventStatus={itemType ? EVENT_STATUS_ENUM[itemType] : null}
        />
      )}
      {openDate && (
        <CountDownOpenDate
          openDate={openDate}
          type="game-card"
          className="nft-game-card__countdown"
          prefixText={itemType ? OPEN_IN_TEXT[itemType] : ''}
        />
      )}
    </>
  );
};
export default NftGameCard;
