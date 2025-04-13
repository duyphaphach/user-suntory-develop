import { FC, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { getListMyOfferStart, cancelOfferStart } from 'redux/nft/slice';
import { selectBicoMetaAddress, selectNftifyExchangeAddress } from 'redux/layout/selector';
import { selectAuthenToken } from 'redux/home/selector';
import { get, isEmpty, some, trim } from 'lodash';

import { columns, filterOptions, filterTypeOfferOptions } from './column';
import CancelOffer from './cancelOffer';
import NfitifyModalComponent from 'components/Base/Modal';
import WalletService from 'services/accounts/WalletService';
import showMessage from '@components//Message';
import { usePrevious, useSocket } from '@common//customHook';
import SearchPanel from '@components//SearchPanel';
import { selectListMyOffer } from './selector';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import TableComponent from '@components//Table';
import { CANCEL_OFFER_STATUS, PAGE_SIZE, SOCKET_EVENT, TYPE_OF_ANT_DESIGN } from '@common//constant';
import { sortDirection } from 'utils';
import { selectCoinDecimal, selectTokenAddress } from 'redux/coin/selector';
import { useWeb3React } from '@web3-react/core';
import { Typography } from 'antd';
import { OFFER_TYPE } from '@common//constant/auction';
import CancelBid from './cancelOffer/CancelBid';
import { selectBCData } from 'redux/preference/selector';
import { getProvider } from 'utils/helpers';
import { useRouter } from 'next/router';

const { Title } = Typography;

const MyOffer: FC<any> = () => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { chainId, connector, account } = useWeb3React();
  const library = getProvider(connector?.provider);
  const initialParamsFilter = {
    name: '',
    status: '',
    type: '',
  };

  const initialParamsTable = {
    currentPage: 1,
    limit: PAGE_SIZE,
    sortField: '',
    sortType: '',
    sortOrder: '',
  };
  const [isVisibleCancelOfferModal, setIsVisibleCancelOfferModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [offerData, setOfferData] = useState<any>({});
  const isOffer = offerData?.type === OFFER_TYPE.OFFER;
  const [currentParamsFilter, setCurrentParamsFilter] = useState(initialParamsFilter);
  const [currentParamsTable, setCurrentParamsTable] = useState<any>(initialParamsTable);

  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);

  const listOffer = useAppSelector(selectListMyOffer);
  const token = useAppSelector(selectAuthenToken);
  const bicoMetaAddress = useAppSelector(selectBicoMetaAddress);
  const bcData = useAppSelector(selectBCData);

  const prevToken = usePrevious(token);

  const currencyKey = offerData?.currencyKey;

  const coinDecimal = useAppSelector(selectCoinDecimal(currencyKey));
  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));
  const dataSource = listOffer.records.map((offer: any, index: number) => {
    const { price, nftify, quantity, totalAmount, expDate, status, currencyName, type, sellOrder } = offer;
    const { name = '', imageUrl = '', imageUrlS = '', urlCode } = get(nftify, [0]) || {};
    const { currentPage, limit } = currentParamsTable;
    return {
      ...offer,
      key: index,
      no: (currentPage - 1) * limit + index + 1,
      name: {
        name,
        imageUrl,
        imageUrlS,
        urlCode,
      },
      price,
      quantity,
      totalAmount,
      expDate:
        !type || type === OFFER_TYPE.OFFER
          ? new Date(expDate || null)
          : new Date(get(sellOrder, [0, 'expiredDate']) || null),
      status: status,
      currencyName,
    };
  });

  const onChangePagination = useCallback(
    (page, pageSize) => {
      setCurrentParamsTable((prevState: any) => ({
        ...prevState,
        currentPage: page,
        limit: pageSize,
      }));
    },
    [currentParamsTable],
  );

  const onChangeTable = useCallback(
    (pagination, filters, sorter) => {
      const { field, order } = sorter;

      setCurrentParamsTable((prevState: any) => ({
        ...prevState,
        sortField: field,
        sortType: sortDirection(order),
        sortOrder: order,
      }));
    },
    [currentParamsTable],
  );

  const toggleCancelOfferModal = useCallback(
    (status?: boolean) => {
      setIsVisibleCancelOfferModal((prevState) => status ?? !prevState);
    },
    [isVisibleCancelOfferModal],
  );

  const getOffer = (data: any) => {
    const { name, price, quantity, totalAmount } = data;
    setOfferData({
      ...data,
      imageUrl: name.imageUrl,
      name: name.name,
      price,
      quantity,
      totalAmount,
    });
    toggleCancelOfferModal();
  };

  const fetchListMyOffer = () => {
    const { currentPage, limit } = currentParamsTable;

    dispatch(
      getListMyOfferStart({
        ...currentParamsTable,
        ...currentParamsFilter,
        offset: (currentPage - 1) * limit,
      }),
    );
  };

  const callbackCancelOffer = async (data: string, txId: any, dataParams: any, offerId: string, fromBico?: boolean) => {
    if (!fromBico) {
      setIsLoading(false);
    }
    switch (data) {
      case CANCEL_OFFER_STATUS.PROGRESS:
        if (!fromBico) {
          setIsVisibleCancelOfferModal(false);
        }
        dispatch(cancelOfferStart({ txId, dataParams, chainId, offerId }));
        break;
      case CANCEL_OFFER_STATUS.SUCCESS:
        setIsVisibleCancelOfferModal(false);
        showMessage(TYPE_OF_ANT_DESIGN.SUCCESS, t(isOffer ? 'message.S10' : 'message.S54'));
        break;
      case CANCEL_OFFER_STATUS.ERROR:
        showMessage(TYPE_OF_ANT_DESIGN.ERROR, isOffer ? 'Your offer is cancelled fail' : 'Your bid is cancelled fail');
        break;
    }
  };

  const onSubmitCancel = async () => {
    setIsLoading(true);
    const wallet = new WalletService().getInstance();
    await wallet.cancelOffer(
      library,
      offerData,
      account,
      nftifyExchangeAddress,
      callbackCancelOffer,
      coinDecimal,
      chainId,
      bcData,
      bicoMetaAddress,
    );
  };

  useEffect(() => {
    router.push('/profile?tab=myNFT');
  }, []);

  useEffect(() => {
    if (prevToken && token !== prevToken) {
      fetchListMyOffer();
      toggleCancelOfferModal(false);
    }
  }, [token]);

  const handleChangeStatusOffer = (data: any) => {
    if (isEmpty(data)) {
      return;
    }

    const { offerId } = data;

    if (some(listOffer.records, { _id: offerId })) {
      fetchListMyOffer();
    }
  };

  const handleCancelSellOrder = (data: any) => {
    if (isEmpty(data)) {
      return;
    }

    const { saleOrderId } = data;

    if (some(listOffer.records, { sellOrderId: saleOrderId })) {
      fetchListMyOffer();
    }
  };

  useSocket({
    event: [SOCKET_EVENT.ACCEPT_OFFER, SOCKET_EVENT.CANCEL_OFFER, SOCKET_EVENT.ACCEPT_OFFER_PROCESSING],
    handleEvent: (data: any) => handleChangeStatusOffer(data),
    dependences: [listOffer, currentParamsTable],
  });

  useSocket({
    event: [SOCKET_EVENT.CANCEL_SELL_ORDER_PROCESSING, SOCKET_EVENT.CANCEL_SELL_ORDER],
    handleEvent: (data: any) => handleCancelSellOrder(data),
    dependences: [listOffer, currentParamsTable],
  });

  useEffect(() => {
    fetchListMyOffer();
  }, [currentParamsTable]);

  useEffect(() => {
    if (currentParamsFilter !== initialParamsFilter) {
      setCurrentParamsTable((prevState: any) => ({
        ...prevState,
        currentPage: 1,
        limit: PAGE_SIZE,
      }));
    }
  }, [currentParamsFilter]);

  const handleSearch = (data: string) => {
    setCurrentParamsFilter((prevState) => ({
      ...prevState,
      name: trim(data),
    }));
  };

  const handleFilter = (data: string, field: string) => {
    setCurrentParamsFilter((prevState) => ({
      ...prevState,
      [field]: data,
    }));
  };

  const handleReset = (data: any) => {
    setCurrentParamsTable(initialParamsTable);
    setCurrentParamsFilter(initialParamsFilter);
  };

  return (
    <div className="my-offer">
      <Title className="title">{t('header.profile_myOffer')}</Title>
      <SearchPanel
        onSearch={handleSearch}
        onFilter={handleFilter}
        selectOptions={filterOptions(t)}
        onReset={handleReset}
        searchPlaceholder={t('common.searchByItemName')}
        filterType
        selectTypeOptions={filterTypeOfferOptions(t)}
      />
      <TableComponent
        columns={columns(t, getOffer, currentParamsTable) as any}
        dataSource={dataSource}
        pageSize={currentParamsTable.limit}
        current={currentParamsTable.currentPage}
        pagination={true}
        total={listOffer.total}
        onChangePagination={onChangePagination}
        onChangeTable={onChangeTable}
        scroll={{ x: 'auto' }}
        emptyDataText={t('nft_detail.text_no_offer')}
      />
      <NfitifyModalComponent
        visible={isVisibleCancelOfferModal}
        handleOnCancel={toggleCancelOfferModal}
        wrapClassName="header__modal cancel-offer__modal modal-form__vertical"
        width={550}
        showIconClose={!isLoading}
        destroyOnClose
      >
        {isOffer ? (
          <CancelOffer offer={offerData} onSubmit={onSubmitCancel} isLoading={isLoading} />
        ) : (
          <CancelBid offer={offerData} onSubmit={onSubmitCancel} isLoading={isLoading} />
        )}
      </NfitifyModalComponent>
    </div>
  );
};

export default MyOffer;
