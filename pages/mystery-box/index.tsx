import { useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import Layout from 'components/Layout';
import withServerSideProps from 'hoc/serverSideProps';
import { GetServerSideProps } from 'next';
import { useTranslation, withTranslation } from 'next-i18next';
import { selectStoreInfo } from 'redux/preference/selector';
import NoBox from '@components//pages/mystery-box/NoBox';
import MysteryBoxCard from '@components//pages/mystery-box/MysteryBoxCard';
import { getListBoxStart, getListBoxSuccess } from 'redux/box/slice';
import { PARAMS_GET_BOX } from '@common//constant/box';
import InfiniteScroll from 'react-infinite-scroller';
import { selectListBox } from 'redux/box/selector';
import { isEmpty } from 'lodash';
import TabsComponent from '@components//Tabs';
import { AUCTION_EVENT_STATUS } from '@common//constant/auction';
import { useRouter } from 'next/router';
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

function MysteryBox() {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    router.replace(WEB_URL.PAGE404);
  }, []);

  const [hasMore, setHasMore] = useState(true);
  const storeInfo = useAppSelector(selectStoreInfo);
  const { data: listBox, total } = useAppSelector(selectListBox);
  const timeout = useRef<any>(null);
  const [limit, setLimit] = useState(PARAMS_GET_BOX.limit);
  const [statusFilter, setStatusFilter] = useState(AUCTION_EVENT_STATUS.LIVE);

  const loadMore = () => {
    if (limit < total) {
      setHasMore(false);
      timeout.current = setTimeout(() => {
        setLimit(limit + PARAMS_GET_BOX.limit);
        dispatch(getListBoxStart({ limit: limit + PARAMS_GET_BOX.limit, statusFilter }));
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
    dispatch(getListBoxStart({ ...PARAMS_GET_BOX, statusFilter }));
    return () => {
      dispatch(getListBoxSuccess({ data: [], total: 0 }));
    };
  }, []);

  const callbackUpdateStatus = (id: any) => {
    const newList = listBox.filter((item: any) => item._id !== id);
    dispatch(getListBoxSuccess({ data: newList, total: total }));
  };

  const onChange = (activeKey: any) => {
    setStatusFilter(activeKey);
    dispatch(getListBoxStart({ ...PARAMS_GET_BOX, statusFilter: activeKey }));
  };

  return (
    <Layout {...storeInfo}>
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
            </InfiniteScroll>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default withTranslation('common')(MysteryBox);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);
