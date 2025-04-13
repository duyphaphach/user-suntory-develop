import { Row } from 'antd';
import { useTranslation } from 'next-i18next';
import { isEmpty } from 'lodash';
import InfiniteScroll from 'react-infinite-scroller';
import { selectListOffer } from 'redux/nft/selector';
import { useAppSelector } from '@common//customHook/store';
import NoDataIconComponent from 'public/svg/no-data';
import useListOffer, { searchPaging } from './useListOffer';
import BidOrOfferItem from './BidOrOfferItem';

const ListNftOffer = ({ nft }: { nft: any }) => {
  const { t } = useTranslation('common');
  const { records, hasMore, searchLimit } = useAppSelector(selectListOffer);
  const { onFetchListOffer } = useListOffer(nft);
  const listOfferData = (records || []).filter(Boolean);

  const loadMore = () => {
    if (!!hasMore) {
      onFetchListOffer(searchLimit + searchPaging.limit);
    }
  };

  return (
    <div className="nft__list-owner">
      {!isEmpty(listOfferData) ? (
        <>
          <div className="nft__list-owner__scroll-wrapper">
            <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore} useWindow={false} threshold={50}>
              {listOfferData.map((item: any, index: any) => (
                <BidOrOfferItem item={item} key={index} />
              ))}
            </InfiniteScroll>
          </div>
        </>
      ) : (
        <Row justify="center" align="middle" className="ant-empty-text">
          <NoDataIconComponent className="image-no-data" />
          <p className="text">{t('nft_detail.text_no_offer')}</p>
        </Row>
      )}
    </div>
  );
};

export default ListNftOffer;
