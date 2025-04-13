import { Tabs } from 'antd';
import { FC } from 'react';
import classnames from 'classnames';

const { TabPane } = Tabs;

interface TabsComponentProps {
  tabs: Array<{ key: any; title: any; content: any }>;
  onChange?: any;
  className?: string;
  defaultActiveKey?: any;
}

const TabsComponent: FC<TabsComponentProps> = ({ tabs = [], onChange, className = '', defaultActiveKey, ...props }) => {
  return (
    <Tabs
      defaultActiveKey={defaultActiveKey?.toString() || tabs[0].key}
      onChange={onChange}
      className={classnames('tabs', className)}
      {...props}
    >
      {tabs.map(({ title, key, content }: any) => (
        <TabPane tab={title} key={key}>
          {content}
        </TabPane>
      ))}
    </Tabs>
  );
};

export default TabsComponent;
