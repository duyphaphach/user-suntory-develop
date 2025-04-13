import { useModal, usePrevious, useSocket } from '@common//customHook';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import SearchPanel from '@components//SearchPanel';
import TableComponent from '@components//Table';
import { isEmpty, trim } from 'lodash';
import React, { useEffect, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { sortDirection } from 'utils';
import { burnRedeemHistoryColumns } from '../column';
import { PAGE_SIZE, SOCKET_EVENT, initialParamsTable } from '@common//constant';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { selectAuthenToken } from 'redux/home/selector';
import { getBurnRedeemHistoryStart } from 'redux/burn-redeem/slice';
import { selectListBurnRedeemHistory } from 'redux/burn-redeem/selector';
import { redeemHistoryDataSource } from '../data';
import ModalRedeemDetail from '@components//pages/burn-redeem/components/ModalRedeemDetail';

const initialParamsFilter = {
  name: '',
  status: '',
};

const BurnRedeemTab: React.FC = () => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();

  const burnRedeemHistory = useAppSelector(selectListBurnRedeemHistory);
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const token = useAppSelector(selectAuthenToken);

  const prevToken = usePrevious(token);
  const { visible, onToggleModal } = useModal();

  const [selectedRedeem, setSelectedRedeem] = useState('');
  const [currentParamsFilter, setCurrentParamsFilter] = useState(initialParamsFilter);
  const [currentParamsTable, setCurrentParamsTable] = useState<any>(initialParamsTable);
  const dataSource = redeemHistoryDataSource(burnRedeemHistory, currentParamsTable);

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

  const fetchListBurnRedeemHistory = () => {
    const { currentPage, limit } = currentParamsTable;
    dispatch(
      getBurnRedeemHistoryStart({
        ...currentParamsTable,
        ...currentParamsFilter,
        offset: (currentPage - 1) * limit,
      }),
    );
  };

  useEffect(() => {
    if (prevToken && token !== prevToken) {
      fetchListBurnRedeemHistory();
    }
  }, [token]);

  useSocket({
    event: [SOCKET_EVENT.BURN_REDEEM],
    handleEvent: (data: any) => {
      if (isEmpty(data)) {
        return;
      }
      fetchListBurnRedeemHistory();
    },
    dependences: [burnRedeemHistory, currentParamsTable],
  });

  useEffect(() => {
    fetchListBurnRedeemHistory();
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

  const openRedeemDetail = (id: string) => {
    setSelectedRedeem(id);
    onToggleModal();
  };

  return (
    <>
      <SearchPanel
        onSearch={handleSearch}
        searchOnly
        onReset={handleReset}
        searchPlaceholder={t('redeem.searchPlaceholder')}
      />
      <TableComponent
        columns={burnRedeemHistoryColumns(t, currentParamsTable, storeNetworkInfo?.url, openRedeemDetail) as any}
        dataSource={dataSource}
        pageSize={currentParamsTable.limit}
        current={currentParamsTable.currentPage}
        pagination
        total={0}
        onChangePagination={onChangePagination}
        onChangeTable={onChangeTable}
        scroll={{ x: 'auto' }}
      />
      <ModalRedeemDetail id={selectedRedeem} visible={visible} onClose={onToggleModal} />
    </>
  );
};

export default BurnRedeemTab;
