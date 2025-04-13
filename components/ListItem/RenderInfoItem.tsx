import { THEME_TYPE } from '@common//constant/themeSetting';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { useTranslation } from 'react-i18next';
import { selectListAirdropComingSoon, selectListAirdropEnded, selectListAirdropLive } from 'redux/airdrop/selector';
import { getListAirdropEventSuccess } from 'redux/airdrop/slice';
import { selectThemeType } from 'redux/config/selector';
import CountDown from '../pages/nft/Bid/BidInfo/CountDown';
import { EVENT_STATUS_ENUM, ListItemType, TOTAL_CLAIMED_TEXT } from '.';
import useItemList from './hooks/useItemList';
import { match } from 'ts-pattern';
import {
  selectListBurnRedeemComingSoon,
  selectListBurnRedeemEnded,
  selectListBurnRedeemLive,
} from 'redux/burn-redeem/selector';
import { getListBurnRedeemSuccess } from 'redux/burn-redeem/slice';

export const RenderInfoItem: React.FC<{
  item: any;
  itemType?: ListItemType;
}> = ({ item, itemType }) => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const { eventStatus, endDate } = item;

  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;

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

  const isEnded =
    eventStatus === eventStatusEnum.ENDED || (eventStatus === eventStatusEnum.CANCELLED && item?.totalClaimed > 0);
  const totalClaimedText = TOTAL_CLAIMED_TEXT[itemType!] || 'airdrop.totalClaimed';

  return (
    <div className="item-content">
      <div className="total-claim">
        <span className="label">{t(totalClaimedText)}:</span>
        <span>&nbsp;{`${item?.totalClaimed}/${item?.totalQuantity}`}</span>
      </div>

      {!isGameTheme && [eventStatusEnum.LIVE, eventStatusEnum.COMING_SOON].includes(eventStatus) && endDate && (
        <CountDown
          className="nft-game-card__countdown"
          currentSellOrder={item}
          updateEventStatus={updateStoreEventStatus}
          type="common-card"
          showDay={false}
          eventStatus={itemType ? EVENT_STATUS_ENUM[itemType] : null}
        />
      )}

      {isEnded && (
        <div className="event-ended">
          <span>{t('airdrop.eventEnded')}</span>
        </div>
      )}
    </div>
  );
};

export default RenderInfoItem;
