import { useState, useCallback, useEffect } from 'react';
import { withTranslation, useTranslation } from 'next-i18next';
import { Typography } from 'antd';
import { GetServerSideProps } from 'next';
import cx from 'classnames';

import { useAppDispatch, useAppSelector } from 'common/customHook/store';
import { ACTIVITY_TYPE } from '@common//constant';
import { sortDirection } from 'utils';
import TableComponent from '@components//Table';
import { activityColumns } from '@components//pages/activity/columns';
import { selectStoreName } from 'redux/config/selector';
import Layout from '@components//Layout';
import { selectIsCardanoChain, selectStoreInfo } from 'redux/preference/selector';
import TabsComponent from '@components//Tabs';
import { activityHistoryFilter } from '@components//pages/activity/data';
import { getListActivityStart } from 'redux/activity/slice';
import { selectListActivity } from 'redux/activity/selector';
import withServerSideProps from 'hoc/serverSideProps';
import { WEB_URL } from '@common//constant/url';

const { Title } = Typography;

const initialParamsTable = {
  offset: 0,
  limit: 10,
  currentPage: 1,
};

function ActivityPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const storeName = useAppSelector(selectStoreName);
  const listActivity = useAppSelector(selectListActivity);
  const storeInfo = useAppSelector(selectStoreInfo);
  const [activityType, setActivityType] = useState(ACTIVITY_TYPE.ALL);
  const [currentParamsTable, setCurrentParamsTable] = useState<any>(initialParamsTable);

  const isCardanoChain = useAppSelector(selectIsCardanoChain);

  const onChangePagination = useCallback(
    (page, pageSize) => {
      setCurrentParamsTable((prevState: any) => ({
        ...prevState,
        currentPage: page,
        offset: (page - 1) * pageSize,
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
  const onChange = (activeKey: any) => {
    setActivityType(activeKey);
  };
  useEffect(() => {
    let typeFilter: any = activityType;
    if (activityType?.toString() === ACTIVITY_TYPE.SALE?.toString()) {
      typeFilter = [ACTIVITY_TYPE.SALE, ACTIVITY_TYPE.BOX].join(',');
    }
    if (activityType?.toString() === ACTIVITY_TYPE.AIRDROP?.toString()) {
      typeFilter = ACTIVITY_TYPE.AIRDROP.toString();
    }
    if (activityType?.toString() === ACTIVITY_TYPE.BURN_REDEEM?.toString()) {
      typeFilter = ACTIVITY_TYPE.BURN_REDEEM.toString();
    }
    dispatch(getListActivityStart({ type: typeFilter, ...currentParamsTable }));
  }, [currentParamsTable, activityType]);

  return (
    <Layout {...storeInfo} canonicalPath={WEB_URL.ACTIVITY}>
      <div className="container">
        <div className="activity-history">
          <Title
            className={cx('title', {
              'mb-5': isCardanoChain,
            })}
          >
            {t('history.activityHistory')}
          </Title>
          <br></br>
          {/* {!isCardanoChain && (
            <TabsComponent tabs={activityHistoryFilter(t)} onChange={onChange} className="activity-history__filter" />
          )} */}
          <TableComponent
            columns={activityColumns(t, currentParamsTable, storeName, storeInfo) as any}
            dataSource={listActivity.records}
            pageSize={currentParamsTable.limit}
            current={currentParamsTable.currentPage}
            pagination
            total={listActivity.total}
            onChangePagination={onChangePagination}
            onChangeTable={onChangeTable}
            scroll={{ x: 'auto' }}
          />
        </div>
      </div>
    </Layout>
  );
}

export default withTranslation('common')(ActivityPage);

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);
