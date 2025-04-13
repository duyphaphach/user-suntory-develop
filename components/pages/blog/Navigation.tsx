import { Button, Space } from 'antd';
import { useEffect, useState } from 'react';
import icon_next from 'public/svg/icon_next.svg';
import icon_prev from 'public/svg/icon_prev.svg';
import { getListBlogStart, getListBlogSuccess } from 'redux/blog/slice';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selecteCategoryOfBlogDetail, selectTotalBlog } from 'redux/blog/selector';

const INIT_PARAMS = {
  offset: 0,
  limit: 3,
};
const Navigation = () => {
  const [params, setParams] = useState(INIT_PARAMS);
  const dispatch = useAppDispatch();
  const categoryId = useAppSelector(selecteCategoryOfBlogDetail);
  const total = useAppSelector(selectTotalBlog);
  const { offset, limit } = params;
  const disablePrevious = offset < limit;
  const disableNext = offset >= total - limit;
  const onClickPrevious = () => {
    setParams({ ...params, offset: offset - limit });
  };
  const onClickNext = () => {
    setParams({ ...params, offset: offset + limit });
  };
  useEffect(() => {
    return () => {
      dispatch(getListBlogSuccess({}));
    };
  }, []);
  useEffect(() => {
    dispatch(getListBlogStart({ ...params, categoryId }));
  }, [params, categoryId]);

  return (
    <Space size="small" className="blog-detail__navigation">
      <Button type="text" onClick={onClickPrevious} disabled={disablePrevious}>
        <img src={icon_prev} />
      </Button>
      <Button type="text" onClick={onClickNext} disabled={disableNext}>
        <img src={icon_next} />
      </Button>
    </Space>
  );
};

export default Navigation;
