import RefreshIcon from 'public/svg/refresh';
import { Tooltip } from 'antd';

const RefreshButton = ({ tooltips, onClick }: any) => {
  return (
    <Tooltip title={tooltips || ''}>
      <div onClick={onClick} className="button-refresh-metadata center-flex-item cursor-pointer">
        <RefreshIcon />
      </div>
    </Tooltip>
  );
};

export default RefreshButton;
