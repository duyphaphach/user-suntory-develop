import { Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import NfitifyModalComponent from '@components//Base/Modal';
import ActionForModalConfirm from './ActionForModalConfirm';

const { Title } = Typography;

const ModalConfirm = ({
  visible,
  onClose,
  title,
  content,
  cancelBtn,
  confirmBtn,
  onConfirm,
  showIconClose = true,
  notShowCancel,
}: {
  visible: boolean;
  onClose: any;
  title: any;
  content?: any;
  cancelBtn?: any;
  confirmBtn?: any;
  onConfirm: any;
  showIconClose?: any;
  notShowCancel?: any;
}) => {
  const { t } = useTranslation('common');

  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={onClose}
      wrapClassName="header__modal confirm-modal"
      width={545}
      destroyOnClose
      showIconClose={showIconClose}
    >
      <Title className="title">{title}</Title>
      <p className="confirm-modal__content">{content}</p>
      <ActionForModalConfirm
        onCancel={onClose}
        onConfirm={onConfirm}
        cancelBtn={cancelBtn}
        confirmBtn={confirmBtn}
        notShowCancel={notShowCancel}
      />
    </NfitifyModalComponent>
  );
};

export default ModalConfirm;
