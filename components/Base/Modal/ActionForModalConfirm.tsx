import { Space } from 'antd';
import NfityButtonComponent from '../Button';
import { buttonSecondary, defaultButton } from '@common//constant/buttonConfig';
import { useTranslation } from 'react-i18next';
import cx from 'classnames';

export interface ActionForModalType {
  onCancel?: any;
  onConfirm?: any;
  cancelBtn?: any;
  confirmBtn?: any;
  className?: any;
  submit?: boolean;
  notShowCancel?: boolean;
  disableConfirm?: boolean;
}

const ActionForModalConfirm = ({
  onCancel,
  onConfirm,
  cancelBtn,
  confirmBtn,
  className,
  submit,
  notShowCancel,
  disableConfirm,
}: ActionForModalType) => {
  const { t } = useTranslation('common');
  return (
    <Space size="middle" className={cx(className, { 'action-has-no-cancel': notShowCancel })}>
      {!notShowCancel && (
        <NfityButtonComponent
          handleOnClick={onCancel}
          data={{
            ...buttonSecondary,
            fontWeight: '700',
            minWidth: '148px',
            minHeight: '48px',
            borderColor: 'var(--color_button_line_stroke)',
          }}
        >
          {cancelBtn || t('common.cancel')}
        </NfityButtonComponent>
      )}

      <NfityButtonComponent
        handleOnClick={onConfirm}
        disabled={disableConfirm}
        data={{
          ...defaultButton,
          fontSize: 16,
          fontWeight: '700',
          minWidth: '148px',
          minHeight: '48px',
        }}
        type={submit ? 'submit' : 'button'}
      >
        {confirmBtn || t('common.text_confirm')}
      </NfityButtonComponent>
    </Space>
  );
};
export default ActionForModalConfirm;
