import React, { FC, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { isEmpty, trim } from 'lodash';
import TableComponent from '@components//Table';
import { initialParamsTable, PAGE_SIZE, SOCKET_EVENT } from '@common//constant';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import SearchPanel from '@components//SearchPanel';
import { useModal, usePrevious, useSocket } from '@common//customHook';
import { selectAuthenToken } from 'redux/home/selector';
import { sortDirection } from 'utils';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { selectListAirdropHistory } from '../selector';
import { airdropHistoryColumns } from '../column';
import ModalShippingConfirm from '@components//pages/nft/ModalShippingConfirm';
import { getListAirdropHistoryStart } from 'redux/airdrop/slice';
import { airdropHistoryDataSource } from '../data';

const initialParamsFilter = {
  name: '',
  status: '',
};

const AirdropHistoryTab: FC<any> = () => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();

  const { visible: visibleShipping, onOpenModal: onOpenModalShipping, onCloseModal: onCloseModalShipping } = useModal();
  const airdropHistories = useAppSelector(selectListAirdropHistory);
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const token = useAppSelector(selectAuthenToken);

  const prevToken = usePrevious(token);

  const [selectedRecord, setSelectedRecord] = useState(null);
  const [currentParamsFilter, setCurrentParamsFilter] = useState(initialParamsFilter);
  const [currentParamsTable, setCurrentParamsTable] = useState<any>(initialParamsTable);
  const dataSource = airdropHistoryDataSource(airdropHistories, currentParamsTable);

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

  const fetchListAirdropHistory = () => {
    const { currentPage, limit } = currentParamsTable;
    dispatch(
      getListAirdropHistoryStart({
        ...currentParamsTable,
        ...currentParamsFilter,
        offset: (currentPage - 1) * limit,
      }),
    );
  };

  useEffect(() => {
    if (prevToken && token !== prevToken) {
      fetchListAirdropHistory();
    }
  }, [token]);

  useSocket({
    event: [SOCKET_EVENT.ACCEPT_OFFER, SOCKET_EVENT.BUY_NFT, SOCKET_EVENT.BUY_RESELL],
    handleEvent: (data: any) => {
      if (isEmpty(data)) {
        return;
      }
      fetchListAirdropHistory();
    },
    dependences: [airdropHistories, currentParamsTable],
  });

  useEffect(() => {
    fetchListAirdropHistory();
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
      keyword: trim(data),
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
    <React.Fragment>
      <SearchPanel
        onSearch={handleSearch}
        searchOnly
        onReset={handleReset}
        searchPlaceholder={t('airdrop.placeholder')}
      />
      <TableComponent
        columns={airdropHistoryColumns(t, currentParamsTable, storeNetworkInfo?.url, openShippingDetail) as any}
        dataSource={dataSource}
        pageSize={currentParamsTable.limit}
        current={currentParamsTable.currentPage}
        pagination
        total={airdropHistories.total}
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
    </React.Fragment>
  );
};

export default AirdropHistoryTab;
