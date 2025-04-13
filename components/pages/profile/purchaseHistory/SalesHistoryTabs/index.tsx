import { FC, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import { trim } from 'lodash';

import { sortDirection } from 'utils';
import TableComponent from '@components//Table';
import { PAGE_SIZE } from '@common//constant';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { usePrevious } from '@common//customHook';
import SearchPanel from '@components//SearchPanel';
import { selectAuthenToken } from 'redux/home/selector';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { getListSaleHistoryStart } from 'redux/nft/slice';
import { selectListSaleHistory } from '../selector';
import { filterPayment, saleHistoryColumns } from '../column';
import { selectIsCardanoChain, selectStoreInfo } from 'redux/preference/selector';

const initialParamsFilter = {
  name: '',
  paymentType: '',
};

const initialParamsTable = {
  currentPage: 1,
  limit: PAGE_SIZE,
  sortField: '',
  sortType: '',
  sortOrder: '',
};

const SalesHistoryTab: FC<any> = () => {
  const { t } = useTranslation('common');
  const dispatch = useAppDispatch();
  const listSaleHistory = useAppSelector(selectListSaleHistory);
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const isCardanoChain = useAppSelector(selectIsCardanoChain);
  const store = useAppSelector(selectStoreInfo);
  const token = useAppSelector(selectAuthenToken);

  const prevToken = usePrevious(token);

  const [currentParamsFilter, setCurrentParamsFilter] = useState(initialParamsFilter);
  const [currentParamsTable, setCurrentParamsTable] = useState<any>(initialParamsTable);
  const dataSource = listSaleHistory?.records?.map((item: any, index: number) => {
    const {
      price,
      nftName,
      imageUrl,
      quantity,
      gasfee,
      createdAt,
      subTotal,
      type,
      currencyName,
      imageUrlS,
      paymentType,
      linktxId,
    } = item || {};
    const { currentPage, limit } = currentParamsTable || {};

    return {
      ...item,
      key: index,
      no: (currentPage - 1) * limit + index + 1,
      nftName,
      imageUrl,
      price,
      quantity,
      gasfee,
      createdAt: createdAt ?? null,
      detail: linktxId,
      subTotal,
      type,
      currencyName,
      imageUrlS,
      paymentType,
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

  const fetchSaleHistory = () => {
    const { currentPage, limit } = currentParamsTable;

    dispatch(
      getListSaleHistoryStart({
        ...currentParamsTable,
        ...currentParamsFilter,
        offset: (currentPage - 1) * limit,
      }),
    );
  };

  useEffect(() => {
    if (prevToken && token !== prevToken) {
      fetchSaleHistory();
    }
  }, [token]);

  useEffect(() => {
    fetchSaleHistory();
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

  const handleFilter = (val: string) => {
    setCurrentParamsFilter((prevState) => ({
      ...prevState,
      paymentType: val,
    }));
  };

  const handleReset = () => {
    setCurrentParamsFilter(initialParamsFilter);
    setCurrentParamsTable(initialParamsTable);
  };

  return (
    <>
      <SearchPanel
        onSearch={handleSearch}
        onFilter={handleFilter}
        onReset={handleReset}
        selectOptions={isCardanoChain ? [] : filterPayment(t)}
        statusPlaceholder={t('fiat.selectPaymentType')}
      />
      <TableComponent
        columns={saleHistoryColumns(t, currentParamsTable, storeNetworkInfo?.url, store, isCardanoChain) as any}
        dataSource={dataSource}
        pageSize={currentParamsTable.limit}
        current={currentParamsTable.currentPage}
        pagination
        total={listSaleHistory.total}
        onChangePagination={onChangePagination}
        onChangeTable={onChangeTable}
        scroll={{ x: 'auto' }}
      />
    </>
  );
};

export default SalesHistoryTab;
