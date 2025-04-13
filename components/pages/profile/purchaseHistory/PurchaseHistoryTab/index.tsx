import { FC, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { isEmpty, trim } from 'lodash';

import TableComponent from '@components//Table';
import { initialParamsTable, PAGE_SIZE, SOCKET_EVENT } from '@common//constant';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import SearchPanel from '@components//SearchPanel';
import { useModal, usePrevious, useSocket } from '@common//customHook';
import { getListPurchaseHistoryStart } from 'redux/nft/slice';
import { selectAuthenToken } from 'redux/home/selector';
import { sortDirection } from 'utils';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { selectListPurchaseHistory } from '../selector';
import { getColumns, filterOptions, filterPayment } from '../column';
import ModalShippingConfirm from '@components//pages/nft/ModalShippingConfirm';
import { purchaseHistoryDataSource } from '../data';
import { selectIsCardanoChain, selectStoreInfo } from 'redux/preference/selector';

const initialParamsFilter = {
  name: '',
  status: '',
  paymentType: '',
};

const PurchaseHistoryTab: FC<any> = () => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();

  const { visible: visibleShipping, onOpenModal: onOpenModalShipping, onCloseModal: onCloseModalShipping } = useModal();

  const purchaseHistories = useAppSelector(selectListPurchaseHistory);
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const store = useAppSelector(selectStoreInfo);
  const token = useAppSelector(selectAuthenToken);
  const prevToken = usePrevious(token);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  const [selectedRecord, setSelectedRecord] = useState(null);
  const [currentParamsFilter, setCurrentParamsFilter] = useState(initialParamsFilter);
  const [currentParamsTable, setCurrentParamsTable] = useState<any>(initialParamsTable);
  const dataSource = purchaseHistoryDataSource(purchaseHistories, currentParamsTable);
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

  const fetchListPurchaseHistory = () => {
    const { currentPage, limit } = currentParamsTable;

    dispatch(
      getListPurchaseHistoryStart({
        ...currentParamsTable,
        ...currentParamsFilter,
        offset: (currentPage - 1) * limit,
      }),
    );
  };

  useEffect(() => {
    if (prevToken && token !== prevToken) {
      fetchListPurchaseHistory();
    }
  }, [token]);

  useSocket({
    event: [SOCKET_EVENT.ACCEPT_OFFER, SOCKET_EVENT.BUY_NFT, SOCKET_EVENT.BUY_RESELL],
    handleEvent: (data: any) => {
      if (isEmpty(data)) {
        return;
      }

      fetchListPurchaseHistory();
    },
    dependences: [purchaseHistories, currentParamsTable],
  });

  useEffect(() => {
    fetchListPurchaseHistory();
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

  const handleFilter = (val: string, field: any) => {
    const newParams = field === 'type' ? 'paymentType' : field;
    setCurrentParamsFilter((prevState) => ({
      ...prevState,
      [newParams]: val,
    }));
  };

  const handleReset = () => {
    setCurrentParamsFilter(initialParamsFilter);
    setCurrentParamsTable(initialParamsTable);
  };

  const openShippingDetail = (shippingInfo: any) => {
    setSelectedRecord(shippingInfo);
    onOpenModalShipping();
  };

  return (
    <>
      <SearchPanel
        onSearch={handleSearch}
        onFilter={handleFilter}
        selectOptions={[]}
        filterType
        selectTypeOptions={isCardanoChain ? [] : filterPayment(t)}
        onReset={handleReset}
        statusPlaceholder={t('history.selectMethod')}
        typePlaceholder={t('fiat.selectPaymentType')}
      />
      <TableComponent
        columns={
          getColumns(t, currentParamsTable, storeNetworkInfo?.url, openShippingDetail, store, isCardanoChain) as any
        }
        dataSource={dataSource}
        pageSize={currentParamsTable.limit}
        current={currentParamsTable.currentPage}
        pagination
        total={purchaseHistories.total}
        onChangePagination={onChangePagination}
        onChangeTable={onChangeTable}
        scroll={{ x: 'auto' }}
      />

      <ModalShippingConfirm
        visible={visibleShipping}
        onCancel={onCloseModalShipping}
        viewOnly
        shippingInfo={selectedRecord}
      />
    </>
  );
};

export default PurchaseHistoryTab;
