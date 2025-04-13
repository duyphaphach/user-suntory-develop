import { Spin, Typography } from 'antd';
import { useTranslation } from 'next-i18next';

import NfitifyModalComponent from '@components//Base/Modal';
import LoadingIcon from '@components//LoadingIcon';

const { Title } = Typography;

const ModalApproveToken = ({
  visible,
  onClose,
  content = 'resell.approveAccesNftContent',
}: {
  visible: boolean;
  onClose: any;
  content?: string;
}) => {
  const { t } = useTranslation('common');

  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={onClose}
      wrapClassName="header__modal resell-modal resell-processing-modal"
      width={545}
      destroyOnClose
      showIconClose={false}
    >
      <Title className="title">{t('resell.approveAccessNftTitle')}</Title>
      <p className="resell-modal__content">{t(content)}</p>

      <Spin indicator={<LoadingIcon />} style={{ fontSize: 36 }} />
    </NfitifyModalComponent>
  );
};

export default ModalApproveToken;
