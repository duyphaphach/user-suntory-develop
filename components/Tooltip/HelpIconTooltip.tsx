import { Tooltip } from 'antd';
import HelpIcon from 'public/svg/help_icon';
import { useTranslation } from 'react-i18next';

const HelpIconTooltip = ({ title }: { title: any }) => {
  const { t } = useTranslation('common');
  return (
    <Tooltip className="help-icon-tooltip" overlayClassName="tooltip-detail" trigger="click" title={t(title)}>
      <span>
        <HelpIcon />
      </span>
    </Tooltip>
  );
};
export default HelpIconTooltip;
