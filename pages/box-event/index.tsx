import { useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import Layout from 'components/Layout';
import withServerSideProps from 'hoc/serverSideProps';
import { GetServerSideProps } from 'next';
import { useTranslation, withTranslation } from 'next-i18next';
import { selectStoreInfo } from 'redux/preference/selector';
import NoBox from '@components//pages/mystery-box/NoBox';
import MysteryBoxCard from '@components//pages/mystery-box/MysteryBoxCard';
import { getListBoxEventStart, getListBoxEventSuccess } from 'redux/box/slice';
import { PARAMS_GET_BOX } from '@common//constant/box';
import InfiniteScroll from 'react-infinite-scroller';
import { selectListBoxEvent } from 'redux/box/selector';
import { isEmpty } from 'lodash';
import TabsComponent from '@components//Tabs';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';
import { Spin } from 'antd';
import LoadingIcon from '@components//LoadingIcon';
import { WEB_URL } from '@common//constant/url';

const boxStatusFilter = (t: any) => [
  {
    title: t('box.live'),
    key: AUCTION_EVENT_STATUS.LIVE,
    content: '',
  },
  {
    title: t('box.comingSoon'),
    key: AUCTION_EVENT_STATUS.COMING_SOON,
    content: '',
  },
  {
    title: t('box.end'),
    key: AUCTION_EVENT_STATUS.ENDED,
    content: '',
  },
];

function BoxEventListing() {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const [hasMore, setHasMore] = useState(true);
  const storeInfo = useAppSelector(selectStoreInfo);
  const { data: listBox, total } = useAppSelector(selectListBoxEvent);
  const timeout = useRef<any>(null);
  const [limit, setLimit] = useState(PARAMS_GET_BOX.limit);
  const [statusFilter, setStatusFilter] = useState(AUCTION_EVENT_STATUS.LIVE);
  const loadMore = () => {
    if (limit < total) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        setLimit(limit + PARAMS_GET_BOX.limit);
        dispatch(getListBoxEventStart({ limit: limit + PARAMS_GET_BOX.limit, statusFilter }));
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };
  useEffect(() => {
    if (!hasMore) {
      setHasMore(true);
    }
  }, [listBox]);

  useEffect(() => {
    dispatch(getListBoxEventStart({ ...PARAMS_GET_BOX, statusFilter }));
    return () => {
      dispatch(getListBoxEventSuccess({ data: [], total: 0 }));
    };
  }, []);

  const callbackUpdateStatus = (id: any) => {
    const newList = listBox.filter((item: any) => item._id !== id);
    dispatch(getListBoxEventSuccess({ data: newList, total: total }));
  };

  const onChange = (activeKey: any) => {
    setStatusFilter(activeKey);
    setLimit(PARAMS_GET_BOX.limit);
    dispatch(getListBoxEventStart({ ...PARAMS_GET_BOX, statusFilter: activeKey }));
  };

  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.BOX_EVENT}>
      <div className="box">
        <div className="container">
          <div className="head-title">{t('box.boxEvent')}</div>
          <TabsComponent
            defaultActiveKey={AUCTION_EVENT_STATUS.LIVE}
            tabs={boxStatusFilter(t)}
            onChange={onChange}
            className="activity-history__filter"
          />

          {isEmpty(listBox) ? (
            <NoBox />
          ) : (
            <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore} threshold={50}>
              {(listBox || []).map((item: any) => (
                <MysteryBoxCard
                  key={item._id}
                  data={item}
                  type="card-listing"
                  callbackUpdateStatus={callbackUpdateStatus}
                />
              ))}
              {!hasMore && <Spin size="large" indicator={<LoadingIcon />} />}
            </InfiniteScroll>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default withTranslation('common')(BoxEventListing);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);
