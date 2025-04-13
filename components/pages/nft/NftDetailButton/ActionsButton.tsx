import NfityButtonComponent from '@components//Base/Button';
import { FC } from 'react';
import { Tooltip } from 'antd';
import { useTranslation } from 'next-i18next';
import { buttonDisabledSmall } from '@common//constant/buttonConfig';
import cx from 'classnames';

type BtnDisableType = {
  text?: string;
  ghostBtn?: boolean;
  size?: 'small';
};
export const ButtonDisabled: FC<BtnDisableType> = ({ text, ghostBtn, size }) => {
  const data: any = ghostBtn
    ? {
        color: 'var(--color_btn_disable) !important',
        buttonType: 'secondary',
        fontSize: 16,
      }
    : {
        background: 'var(--color_btn_disable) !important',
        color: 'var(--color_btn_text_disable) !important',
        buttonType: 'primary',
        fontSize: 16,
      };
  const style = size === 'small' ? buttonDisabledSmall : data;
  return (
    <NfityButtonComponent data={style} className="prevent-click">
      {text}
    </NfityButtonComponent>
  );
};
type BtnInvalidType = BtnDisableType & {
  tooltip?: any;
  objTooltip?: any;
  placement?: any;
};
export const BtnInvalid: FC<BtnInvalidType> = ({
  tooltip,
  text = 'nft_detail.button_buy_now',
  ghostBtn,
  objTooltip,
  placement,
  size,
}) => {
  const { t } = useTranslation('common');
  return (
    <Tooltip
      title={t(tooltip, objTooltip)}
      placement={placement ? placement : 'top'}
      overlayClassName={cx('button-tooltip', { 'button-tooltip--no-arrow': placement })}
    >
      <div>
        <ButtonDisabled text={t(text)} ghostBtn={ghostBtn} size={size} />
      </div>
    </Tooltip>
  );
};
