import { FC, useEffect, useRef, useState } from 'react';
import _isEmpty from 'lodash/isEmpty';
import NoItem from 'public/images/aridrop_no_item.png';
import { useTranslation } from 'react-i18next';
import ListItem, { ListItemType } from '../../../components/ListItem';
import { useAppSelector } from '@common//customHook/store';
import { AIRDROP_EVENT_STATUS, DEFAULT_GAME_LIMIT, searchPaging } from '@common//constant/airdrop';
import InfiniteScroll from 'react-infinite-scroller';
import useListAirDrop from './useListAirdrop';
import { WEB_URL } from '@common//constant/url';
import { animateScroll } from 'react-scroll';
import { selectPositionScrollTop, selectPreviousPathName } from 'redux/layout/selector';
import { THEME_TYPE } from '@common//constant/themeSetting';
import { selectThemeType } from 'redux/config/selector';
import { selectListAirdropComingSoon, selectListAirdropEnded, selectListAirdropLive } from 'redux/airdrop/selector';

const scroll = animateScroll;

type ListType = {
  title: string;
  status: number;
  storeId: string;
};

const AirdropList: FC<ListType> = ({ title, status, storeId }) => {
  const themeType = useAppSelector(selectThemeType);
  const { t } = useTranslation();
  const timeout = useRef<any>(null);
  const [hasMore, setHasMore] = useState(true);
  const { onFetchListAirdrop } = useListAirDrop({ status: status, storeId: storeId, themeType: themeType });
  const [listSearchData, setListSearchData] = useState([]);
  const [hasScroll, setHasScroll] = useState(false);

  const previousPathName = useAppSelector(selectPreviousPathName);
  const positionScroll = useAppSelector(selectPositionScrollTop);

  let airdropList: any = [];
  if (status == AIRDROP_EVENT_STATUS.COMING_SOON) {
    airdropList = useAppSelector(selectListAirdropComingSoon);
  }
  if (status == AIRDROP_EVENT_STATUS.LIVE) {
    airdropList = useAppSelector(selectListAirdropLive);
  }
  if (status == AIRDROP_EVENT_STATUS.ENDED) {
    airdropList = useAppSelector(selectListAirdropEnded);
  }

  useEffect(() => {
    if (previousPathName.includes(WEB_URL.AIRDROP) && listSearchData.length) {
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
      setListSearchData(airdropList?.data);
      setHasMore(true);
      return;
    }
    setListSearchData(airdropList?.data);
  }, [airdropList]);

  const loadMore = () => {
    if (airdropList?.total > searchPaging?.limit && airdropList?.total > listSearchData?.length) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        const _limit = themeType === THEME_TYPE.DEFAULT ? searchPaging.limit : DEFAULT_GAME_LIMIT;
        const searchLimit = airdropList?.data?.length + _limit;
        onFetchListAirdrop(searchLimit);
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  return (
    <div>
      <h2 className="title">{title}</h2>
      <div className="content">
        {_isEmpty(airdropList?.data) ? (
          <div className="no-item">
            <img src={NoItem} alt="No data" />
            <p className="notifi">{t('airdrop.messageNoItem')}</p>
          </div>
        ) : (
          <div className="content-wrapper">
            <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore}>
              <ListItem list={airdropList?.data} hasMore={hasMore} itemType={ListItemType.AIRDROP} />
            </InfiniteScroll>
          </div>
        )}
      </div>
    </div>
  );
};

export default AirdropList;
