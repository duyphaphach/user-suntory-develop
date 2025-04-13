import { Tag } from 'antd';

const Category = ({ data }: { data: any }) => (
  <div className="list-tag">
    {data?.map((data: any, index: number) => (
      <Tag key={index}>{data?.name || data}</Tag>
    ))}
  </div>
);

export default Category;
