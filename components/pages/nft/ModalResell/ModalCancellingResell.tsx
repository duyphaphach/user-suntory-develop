import { Spin, Typography } from 'antd';
import { useTranslation } from 'next-i18next';

import SignRequestIcon from 'public/svg/signRequest';
import NfitifyModalComponent from '@components//Base/Modal';
import LoadingIcon from '@components//LoadingIcon';

const { Title } = Typography;

const ModalCancellingResell = ({ visible, onClose }: { visible: boolean; onClose: any }) => {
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
      <Title className="title">{t('resell.cancelYourSellingTitle')}</Title>
      <p className="resell-modal__content">{t('resell.cancelYourSellingContent')}</p>
      <div className="resell-modal__img-sign">
        <SignRequestIcon />
      </div>
      <Spin indicator={<LoadingIcon />} style={{ fontSize: 36 }} />
    </NfitifyModalComponent>
  );
};

export default ModalCancellingResell;
