import Link from 'next/link';
import { BreakPointMax } from 'styles';
import { useBidEvent } from '@common//customHook';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { getPositionScroll } from 'redux/layout/slice';
import { DEFAULT_LANGUAGE, SELL_STATUS } from '@common//constant';
import { AUCTION_EVENT_STATUS, SELL_ORDER_TYPE } from '@common//constant/auction';

import { useRouter } from 'next/router';
import NftDefaultCard from './NftDefaultCard';
import NftGameCard from '../Game/NftGameCard';
import { selectThemeType } from 'redux/config/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { ListItemType } from '.';
import { selectStoreInfo } from 'redux/preference/selector';

const RenderListItem = ({
  item,
  isHistoryPage,
  price,
  withoutLink,
  itemType = ListItemType.NFT,
}: {
  item: any;
  isHistoryPage?: boolean;
  price: any;
  withoutLink?: boolean;
  itemType?: ListItemType;
}) => {
  const store = useAppSelector(selectStoreInfo);
  const router = useRouter();
  const { locale } = router;

  const dispatch = useAppDispatch();

  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;

  const { sellOrder, sellStatus } = item || {};
  const { type } = sellOrder || {};

  const { bidEventStatus, setBidEventStatus } = useBidEvent(sellOrder);

  const isOnAuction =
    sellStatus === SELL_STATUS.ON_SALE &&
    type === SELL_ORDER_TYPE.TIME_AUCTION &&
    bidEventStatus !== AUCTION_EVENT_STATUS.ENDED;

  const updateEventStatus = (status: any) => {
    setBidEventStatus(status);
  };

  const onClickLink = () => {
    const html = document.querySelector('html');
    const scrollTop = html?.scrollTop;
    dispatch(getPositionScroll(scrollTop));
  };

  const sizes = `(min-width: ${BreakPointMax.desktop_max}) 25vw, (min-width: ${BreakPointMax.mobile_max}) 50vw, 100vw`;

  const DETAIL_LINKS = {
    [ListItemType.NFT]: handleDynamicUrl(store?.domain, `${WEB_URL.NFT}/${item?.urlCode}`),
    [ListItemType.AIRDROP]: handleDynamicUrl(store?.domain, `${WEB_URL.AIRDROP}/${item?.urlCode}`),
    [ListItemType.BURN_REDEEM]: handleDynamicUrl(store?.domain, `${WEB_URL.BURN_REDEEM}/${item?.urlCode}`),
  };
  const href = DETAIL_LINKS[itemType];

  return (
    <>
      {!withoutLink ? (
        <Link href={href} locale={locale}>
          <a className="list__item col-4" onClick={onClickLink}>
            {isGameTheme ? (
              <NftGameCard
                item={item}
                sizes={sizes}
                isOnAuction={isOnAuction}
                isHistoryPage={isHistoryPage}
                updateEventStatus={updateEventStatus}
                price={price}
                bidEventStatus={bidEventStatus}
                itemType={itemType}
              />
            ) : (
              <NftDefaultCard
                item={item}
                sizes={sizes}
                isOnAuction={isOnAuction}
                isHistoryPage={isHistoryPage}
                updateEventStatus={updateEventStatus}
                price={price}
                itemType={itemType}
              />
            )}
          </a>
        </Link>
      ) : (
        <Link href={href} locale={locale}>
          <a
            className="list__item col-4"
            onClick={onClickLink}
            // href={locale === DEFAULT_LANGUAGE ? href : `/${locale}${href}`}
          >
            {isGameTheme ? (
              <NftGameCard
                item={item}
                sizes={sizes}
                isOnAuction={isOnAuction}
                isHistoryPage={isHistoryPage}
                updateEventStatus={updateEventStatus}
                price={price}
                bidEventStatus={bidEventStatus}
                itemType={itemType}
              />
            ) : (
              <NftDefaultCard
                item={item}
                sizes={sizes}
                isOnAuction={isOnAuction}
                isHistoryPage={isHistoryPage}
                updateEventStatus={updateEventStatus}
                price={price}
                itemType={itemType}
              />
            )}
          </a>
        </Link>
      )}
    </>
  );
};

export default RenderListItem;
