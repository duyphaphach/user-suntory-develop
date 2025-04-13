import { Modal } from 'antd';
import Close from 'public/svg/close';
import { checkIsMobile } from 'utils';

interface NfityModalProps {
  children: any;
  handleOnCancel?: () => void;
  visible: boolean;
  wrapClassName: string;
  width: number;
  showIconClose?: boolean;
  destroyOnClose?: boolean;
  afterClose?: any;
}

export interface ModalType {
  visible: boolean;
  onClose: any;
  title?: any;
  content?: any;
  showIconClose?: any;
}

const NfitfyModal: React.FC<NfityModalProps> = ({
  children,
  handleOnCancel,
  visible,
  wrapClassName,
  width,
  showIconClose = true,
  ...props
}) => {
  const onCancelModal = () => {
    if (!handleOnCancel) {
      return;
    }

    handleOnCancel();
  };

  return (
    <Modal
      visible={visible}
      closable={false}
      onCancel={onCancelModal}
      footer={null}
      wrapClassName={wrapClassName}
      width={width}
      maskClosable={showIconClose}
      centered={checkIsMobile() ? true : false}
      {...props}
    >
      {showIconClose && <Close onClick={onCancelModal} />}
      {children}
    </Modal>
  );
};

export default NfitfyModal;
