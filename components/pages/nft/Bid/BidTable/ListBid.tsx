import { Row } from 'antd';
import { useTranslation } from 'next-i18next';
import { isEmpty } from 'lodash';
import InfiniteScroll from 'react-infinite-scroller';
import { selectListBid } from 'redux/nft/selector';
import { useAppSelector } from '@common//customHook/store';
import NoDataIconComponent from 'public/svg/no-data';
import useListBid, { searchPaging } from './useListBid';
import BidOrOfferItem from '../../NftSellingInfo/BidOrOfferItem';

const ListBid = ({ nft }: { nft: any }) => {
  const { t } = useTranslation('common');
  const { records, hasMore, searchLimit } = useAppSelector(selectListBid);
  const { onFetchListBid } = useListBid(nft);
  const listBid = (records || []).filter(Boolean);
  const loadMore = () => {
    if (!!hasMore) {
      onFetchListBid(searchLimit + searchPaging.limit);
    }
  };
  return (
    <div className="nft__list-owner">
      {!isEmpty(listBid) ? (
        <>
          <div className="nft__list-owner__scroll-wrapper">
            <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore} useWindow={false} threshold={50}>
              {listBid.map((item: any, index: any) => (
                <BidOrOfferItem item={item} key={index} bid />
              ))}
            </InfiniteScroll>
          </div>
        </>
      ) : (
        <Row justify="center" align="middle" className="ant-empty-text">
          <NoDataIconComponent className="image-no-data" />
          <p className="text">{t('bid.noBid')}</p>
        </Row>
      )}
    </div>
  );
};

export default ListBid;
