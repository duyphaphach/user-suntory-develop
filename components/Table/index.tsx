import { FC } from 'react';
import { Pagination, Table } from 'antd';
import { useTranslation } from 'next-i18next';
import { PAGE_SIZE_OPTIONS } from '../../common/constant';
import { ColumnsType, TablePaginationConfig } from 'antd/lib/table';
import { FilterValue, GetRowKey, SorterResult, TableCurrentDataSource } from 'antd/lib/table/interface';
import { SizeType } from 'antd/lib/config-provider/SizeContext';
import NoData from 'public/svg/no-data';
import cx from 'classnames';

type TableProps = {
  columns?: ColumnsType<any>;
  dataSource?: readonly any[];
  current?: number;
  pageSize?: number;
  total?: number;
  rowClassName?: string;
  pageSizeOptions?: string[];
  onChangeTable?: (
    pagination: TablePaginationConfig,
    filters: Record<string, FilterValue | null>,
    sorter: SorterResult<any> | SorterResult<any>[],
    extra: TableCurrentDataSource<any>,
  ) => void;
  onChangePagination?: (page: number, pageSize?: number) => void;
  size?: SizeType;
  pagination?: boolean;
  bordered?: boolean;
  rowKey?: string | GetRowKey<any>;
  config?: object;
  scroll?: any;
  tableLayout?: any;
  className?: string;
  emptyData?: any;
  components?: any;
  loading?: any;
  emptyDataText?: string;
  notOverflow?: boolean;
};

const TableComponent: FC<TableProps> = ({
  columns,
  dataSource,
  current,
  pageSize,
  total,
  rowClassName,
  pageSizeOptions,
  onChangeTable,
  onChangePagination,
  size,
  pagination = true,
  bordered,
  rowKey,
  emptyData,
  emptyDataText = '',
  notOverflow,
  ...props
}) => {
  const { t } = useTranslation('common');

  const renderEmptyData = () => {
    return (
      emptyData || (
        <div className="ant-empty-text">
          <NoData className="image-no-data" />
          <p className="text">{emptyDataText || t('common.no_data')}</p>
        </div>
      )
    );
  };

  return (
    <div className="table">
      <Table
        className={cx('table__table', { 'not-overflow-tablet': total?.toString() === '0' || notOverflow })}
        locale={{
          emptyText: renderEmptyData(),
        }}
        pagination={false}
        columns={columns}
        bordered={bordered}
        rowClassName={rowClassName}
        dataSource={dataSource}
        onChange={onChangeTable}
        size={size}
        showSorterTooltip={false}
        rowKey={rowKey}
        {...props}
      />
      {pagination && (
        <div className="my-pagination">
          <Pagination
            size="small"
            total={total ? total : 1}
            current={current}
            onChange={onChangePagination}
            pageSizeOptions={pageSizeOptions ? pageSizeOptions : PAGE_SIZE_OPTIONS}
            pageSize={pageSize}
            showSizeChanger
          />
        </div>
      )}
    </div>
  );
};

export default TableComponent;
