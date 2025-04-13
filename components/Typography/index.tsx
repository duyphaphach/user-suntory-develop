import { FC } from 'react';
import { Typography } from 'antd';

import IconCopy from 'public/svg/iconCopy';
import IconChecked from 'public/svg/iconChecked';

const { Text } = Typography;

const MyTypography: FC<{ type: string; children: any }> = ({ type, children }) => {
  return <Text className={type}>{children}</Text>;
};

export const TypographyCopyable: FC<{ copyText?: string; displayText: string; showTooltip?: any }> = ({
  copyText = '',
  displayText = '',
  showTooltip = false,
  ...props
}) => {
  return (
    <Text
      className="typography-copyable"
      copyable={{
        text: copyText ?? displayText,
        tooltips: false,
        icon: [<IconCopy key="copy" />, <IconChecked key="checked" />],
        ...props,
      }}
    >
      {!showTooltip && displayText}
      {showTooltip && <span title={copyText}>{displayText}</span>}
    </Text>
  );
};

export default MyTypography;
