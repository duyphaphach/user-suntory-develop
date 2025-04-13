import { FC, useEffect, useRef, useState } from 'react';
import _isEmpty from 'lodash/isEmpty';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@common//customHook/store';
import { DEFAULT_GAME_LIMIT, searchPaging } from '@common//constant/airdrop';
import InfiniteScroll from 'react-infinite-scroller';
import { WEB_URL } from '@common//constant/url';
import { animateScroll } from 'react-scroll';
import { selectPositionScrollTop, selectPreviousPathName } from 'redux/layout/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { selectThemeType } from 'redux/config/selector';
import useBurnRedeemList from './hooks/useBurnRedeemList';
import { BURN_REDEEM_STATUS } from '@common//constant/burn-redeem';
import ListItem, { ListItemType } from '@components//ListItem';
import { match } from 'ts-pattern';
import {
  selectListBurnRedeemComingSoon,
  selectListBurnRedeemEnded,
  selectListBurnRedeemLive,
} from 'redux/burn-redeem/selector';
import IconFire from 'public/svg/burn_redeem_activity';

const scroll = animateScroll;

type ListType = {
  title: string;
  status: number;
  storeId: string;
};

const BurnRedeemList: FC<ListType> = ({ title, status, storeId }) => {
  const { t } = useTranslation();

  const timeout = useRef<any>(null);

  const themeType = useAppSelector(selectThemeType);

  const [hasMore, setHasMore] = useState(true);
  const [listSearchData, setListSearchData] = useState([]);
  const [hasScroll, setHasScroll] = useState(false);

  const { onFetchBurnRedeemList } = useBurnRedeemList({ status, storeId, themeType });

  const previousPathName = useAppSelector(selectPreviousPathName);
  const positionScroll = useAppSelector(selectPositionScrollTop);

  const burnRedeemSelector = match(status)
    .with(BURN_REDEEM_STATUS.COMING_SOON, () => selectListBurnRedeemComingSoon)
    .with(BURN_REDEEM_STATUS.LIVE, () => selectListBurnRedeemLive)
    .with(BURN_REDEEM_STATUS.ENDED, () => selectListBurnRedeemEnded)
    .run();

  const burnRedeemList = useAppSelector(burnRedeemSelector);

  useEffect(() => {
    if (previousPathName.includes(WEB_URL.BURN_REDEEM) && listSearchData.length) {
      if (!hasScroll) {
        scroll.scrollTo(positionScroll);
        searchPaging.offset =
          listSearchData.length > searchPaging.limit ? listSearchData.length - searchPaging.limit : 0;
        setHasScroll(true);
      }
    }
  }, [positionScroll, previousPathName, listSearchData, hasScroll]);

  useEffect(() => {
    if (!hasMore) {
      setListSearchData(burnRedeemList?.data);
      setHasMore(true);
      return;
    }
    setListSearchData(burnRedeemList?.data);
  }, [burnRedeemList]);

  const loadMore = () => {
    if (burnRedeemList?.total > searchPaging?.limit && burnRedeemList?.total > listSearchData?.length) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        const _limit = themeType === THEME_TYPE.DEFAULT ? searchPaging.limit : DEFAULT_GAME_LIMIT;
        const searchLimit = burnRedeemList?.data?.length + _limit;
        onFetchBurnRedeemList(searchLimit);
      }, 0);
    } else {
      clearTimeout(timeout.current);
    }
  };

  return (
    <div>
      <h2 className="title">{title}</h2>
      <div className="content">
        {_isEmpty(burnRedeemList?.data) ? (
          <div className="no-item">
            <IconFire width={128} height={128} />
            <p className="notifi">{t('redeem.messageNoItem')}</p>
          </div>
        ) : (
          <div className="content-wrapper">
            <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore}>
              <ListItem list={burnRedeemList?.data} hasMore={hasMore} itemType={ListItemType.BURN_REDEEM} />
            </InfiniteScroll>
          </div>
        )}
      </div>
    </div>
  );
};

export default BurnRedeemList;
