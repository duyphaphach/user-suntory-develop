import { MY_NFT_FILTER_STATUS } from '@common//constant';
import { useAppSelector } from '@common//customHook/store';
import LoadingIcon from '@components//LoadingIcon';
import NoData from '@components//NoData';
import SearchPanel from '@components//SearchPanel';
import { useWeb3React } from '@web3-react/core';
import { Spin } from 'antd';
import { get, isEmpty } from 'lodash';
import { useTranslation } from 'next-i18next';
import { useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroller';
import { selectAuthenToken } from 'redux/home/selector';
import { selectListMyNFT } from 'redux/nft/selector';
import MyNftCard from '../MyNftCard';
import useMyNftData, { searchPaging } from '../nftDetail/useMyNftData';

const filterOptions = (t: any) => [
  { name: t('common.text_all'), value: MY_NFT_FILTER_STATUS.ALL },
  { name: t('search.on_sale'), value: MY_NFT_FILTER_STATUS.ON_SALE },
];

const MyNftTab = () => {
  const { t } = useTranslation('common');

  const { account } = useWeb3React();

  const [hasMore, setHasMore] = useState(false);
  const [listMyNft, setListMyNft] = useState([]);
  const [condition, setCondition] = useState({});

  const timeout = useRef<any>(null);

  const { records, total, searchLimit } = useAppSelector(selectListMyNFT);

  const token = useAppSelector(selectAuthenToken);

  const { onFetchMyNft } = useMyNftData(account, token, condition);

  const onSubmit = (fieldName: any) => (value: any) => {
    const field = { [fieldName]: value };

    setCondition((prevCondition) => {
      const newCondition = {
        ...prevCondition,
        ...field,
      };

      onFetchMyNft({ ...newCondition, searchLimit: searchPaging.limit });

      return newCondition;
    });
  };

  const loadMore = () => {
    if (searchLimit < total) {
      setHasMore(false);

      timeout.current = setTimeout(() => {
        onFetchMyNft({ ...condition, searchLimit: searchLimit + searchPaging.limit });
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  useEffect(() => {
    if (!hasMore) {
      setHasMore(true);
    }
    setListMyNft(records || []);
  }, [records]);
  return (
    <div className="my-nft">
      <SearchPanel
        className="my-nft__filter"
        onSearch={onSubmit('name')}
        onFilter={onSubmit('status')}
        selectOptions={filterOptions(t)}
        statusPlaceholder={t('nft_detail.placeholder_select_status')}
        noReset
      />

      <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore} threshold={50}>
        {isEmpty(listMyNft) ? (
          <NoData type="no-item" minHeight={'500px'} />
        ) : (
          <div className="list">
            {listMyNft.map((item: any, index: number) => {
              const nftify = get(item, ['nftify', 0]);
              return <MyNftCard item={{ ...item, ...nftify }} key={index} type="nft" />;
            })}
          </div>
        )}
      </InfiniteScroll>

      {!hasMore && <Spin size="large" indicator={<LoadingIcon />} />}
    </div>
  );
};

export default MyNftTab;
