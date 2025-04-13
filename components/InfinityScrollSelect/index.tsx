import { useState, useEffect, FC } from 'react';
import { Select } from 'antd';
import { DEBOUNCE_SEARCH_TIME, MAX_LENGTH_INPUT } from '@common//constant';
import { useDebounce } from '@common//customHook/useDebounce';
import { FieldInputProps, FormikProps } from 'formik';

const { Option } = Select;

const InfinityScrollSelect: FC<{
  fetchData?: any;
  renderOption?: any;
  limit?: number;
  value?: any;
  field?: FieldInputProps<any>;
  props?: any;
  form?: FormikProps<any>;
  className?: string;
  onChange?: any;
}> = ({
  fetchData,
  renderOption: renderOptionProps,
  limit = 20,
  value: valueProps,
  field,
  form,
  className,
  onChange,
  ...props
}) => {
  const [dataShow, setDataShow] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [searchValue, setSearchValue] = useState('');
  const [value, setValue] = useState(valueProps);
  const debouncedSearchVal = useDebounce(searchValue, DEBOUNCE_SEARCH_TIME);
  useEffect(() => {
    setValue(valueProps);
  }, [valueProps]);

  const fetchMoreData = async (currentSearchVal?: string, isFetchFromStart?: boolean) => {
    if (!isFetchFromStart) {
      // continue fetch when scroll
      const res = await fetchData({ limit, offset, searchValue: currentSearchVal });
      if (res?.meta?.code === 0) {
        setDataShow([...dataShow, ...(res?.data?.records || [])]);
        setOffset(offset + limit);
        setTotal(res?.data?.total);
      }
      return;
    }
    // fetch from start when change search value
    const res = await fetchData({ limit, offset: 0, searchValue: currentSearchVal });
    if (res?.meta?.code === 0) {
      setDataShow(res?.data?.records || []);
      setOffset(limit);
      setTotal(res?.data?.total);
    }
  };

  useEffect(() => {
    fetchMoreData('');
  }, []);

  useEffect(
    () => {
      fetchMoreData(debouncedSearchVal, true);
    },
    [debouncedSearchVal], // Only call effect if debounced search term changes
  );

  const onSearch = (value: any) => {
    if (value?.length > MAX_LENGTH_INPUT) {
      return;
    }
    setSearchValue(value);
  };

  const handleScroll = (e: any) => {
    const target = e.target;
    const clientHeight = target.clientHeight;
    const scrollHeight = target.scrollHeight;
    const scrollTop = target.scrollTop;
    const isNearTheBottom = clientHeight + scrollTop >= (3 / 5) * scrollHeight;
    if (total && dataShow.length >= total) {
      // fetch max data
      return;
    }
    if (isNearTheBottom) {
      fetchMoreData(debouncedSearchVal);
    }
  };

  const renderOption = ({ item, index }: { item: any; index: number }) => {
    if (renderOptionProps) {
      return renderOptionProps({ item, index });
    }
    return (
      <Option key={item._id} value={item._id} name={item.name}>
        {item.name}
      </Option>
    );
  };

  const filterOption = () => {
    return true;
  };

  const handleChange = (selectValue: any) => {
    if (!onChange) {
      if (field?.name && form) {
        form.setFieldValue(
          field.name,
          dataShow.find((item) => item._id === selectValue),
        );
      } else {
        setValue(selectValue);
      }
    } else {
      onChange({ item: dataShow.find((item) => item._id === selectValue), form, field });
    }
  };

  return (
    <div className={className}>
      <Select
        {...field}
        onPopupScroll={handleScroll}
        showSearch
        filterOption={filterOption}
        onSearch={onSearch}
        searchValue={searchValue}
        value={value?._id || value}
        onChange={handleChange}
        optionLabelProp="name"
        dropdownMatchSelectWidth
        {...props}
      >
        {dataShow.map((item, index) => renderOption({ item, index }))}
      </Select>
    </div>
  );
};

export default InfinityScrollSelect;
