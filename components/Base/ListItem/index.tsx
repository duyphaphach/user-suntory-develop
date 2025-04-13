import { FC } from 'react';
import { useTranslation } from 'next-i18next';
import cx from 'classnames';
import Link from 'next/link';

import defaultImg from 'public/images/preview-sub.png';
import defaultImgDark from 'public/images/preview-sub-dark.png';
import { SELL_STATUS } from '@common//constant';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { useAppSelector } from '@common//customHook/store';
import { selectIsDarkmode } from '@components//Header/selector';
import { useRouter } from 'next/router';
import { AUCTION_EVENT_STATUS, SELL_ORDER_TYPE } from '@common//constant/auction';
import { useBidEvent } from '@common//customHook';

import { getHasHighestBid } from 'utils';
import { selectThemeType } from 'redux/config/selector';
import ProductContent from './ProductContent';
import { selectStoreInfo } from 'redux/preference/selector';

type ListItemProps = {
  item?: any;
  price?: string;
  isHighlight?: boolean;
  rowsRenderCondition?: any;
  customRenderCardInfo?: any;
  noBackground?: boolean;
};

const ListItem: FC<ListItemProps> = ({
  item,
  price = 'price',
  isHighlight,
  rowsRenderCondition,
  customRenderCardInfo,
  noBackground,
}) => {
  const router = useRouter();
  const store = useAppSelector(selectStoreInfo);
  const { locale } = router;
  const isDarkmode = useAppSelector(selectIsDarkmode);
  const themeType = useAppSelector(selectThemeType);
  const isGameTheme = themeType === THEME_TYPE.GAME_THEME;
  const { perRows } = rowsRenderCondition || {};
  const { urlCode, imageUrl, imageUrlL, imageUrlM, imageUrlS, name, sellOrder, fileType, sellStatus } = item || {};
  const { type } = sellOrder || {};
  const { bidEventStatus, setBidEventStatus } = useBidEvent(sellOrder);
  const updateEventStatus = (status: any) => {
    setBidEventStatus(status);
  };
  const hasHighestBid = getHasHighestBid(sellOrder);
  const isOnSale = sellStatus === SELL_STATUS.ON_SALE;
  const isOnAuction =
    isOnSale && type === SELL_ORDER_TYPE.TIME_AUCTION && bidEventStatus !== AUCTION_EVENT_STATUS.ENDED;
  return urlCode ? (
    <Link href={handleDynamicUrl(store?.domain, `${WEB_URL.NFT}/${urlCode}`)} locale={locale}>
      <a
        className={cx(isGameTheme ? '' : 'collection__item--wrap w-100', {
          [`row--${perRows}`]: !!perRows,
        })}
      >
        <ProductContent
          imageUrl={imageUrl}
          isDarkmode={isDarkmode}
          defaultImgDark={defaultImgDark}
          defaultImg={defaultImg}
          perRows={perRows}
          isGameTheme={isGameTheme}
          item={item}
          isOnAuction={isOnAuction}
          updateEventStatus={updateEventStatus}
          price={price}
          bidEventStatus={bidEventStatus}
          fileType={fileType}
          urlCode={urlCode}
          imageUrlS={imageUrlS}
          imageUrlM={imageUrlM}
          imageUrlL={imageUrlL}
          sellOrder={sellOrder}
          isHighlight={isHighlight}
          hasHighestBid={hasHighestBid}
          customRenderCardInfo={customRenderCardInfo}
          name={name}
          noBackground={noBackground}
        />
      </a>
    </Link>
  ) : (
    <div
      className={cx(isGameTheme ? '' : 'collection__item--wrap w-100', {
        [`row--${perRows}`]: !!perRows,
      })}
    >
      <ProductContent
        imageUrl={imageUrl}
        isDarkmode={isDarkmode}
        defaultImgDark={defaultImgDark}
        defaultImg={defaultImg}
        perRows={perRows}
        isGameTheme={isGameTheme}
        item={item}
        isOnAuction={isOnAuction}
        updateEventStatus={updateEventStatus}
        price={price}
        bidEventStatus={bidEventStatus}
        fileType={fileType}
        urlCode={urlCode}
        imageUrlS={imageUrlS}
        imageUrlM={imageUrlM}
        imageUrlL={imageUrlL}
        sellOrder={sellOrder}
        isHighlight={isHighlight}
        hasHighestBid={hasHighestBid}
        customRenderCardInfo={customRenderCardInfo}
        name={name}
        noBackground={noBackground}
      />
    </div>
  );
};

export default ListItem;
