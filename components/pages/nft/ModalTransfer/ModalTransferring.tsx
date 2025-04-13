import { Spin, Typography } from 'antd';
import { useTranslation } from 'next-i18next';
import NfitifyModalComponent from '@components//Base/Modal';
import SignRequestIcon from 'public/svg/signRequest';
import LoadingIcon from '@components//LoadingIcon';

const { Title } = Typography;

const ModalTransferringNft = ({ onClose }: { onClose: any }) => {
  const { t } = useTranslation('common');

  return (
    <NfitifyModalComponent
      visible={true}
      handleOnCancel={onClose}
      wrapClassName="header__modal resell-modal resell-processing-modal transferring-modal"
      width={545}
      destroyOnClose
      showIconClose={false}
    >
      <Title className="title">{t('transfer.transferring')}</Title>
      <p className="transfer-modal__content">{t('transfer.transferringDesc')}</p>
      <div className="resell-modal__img-sign">
        <SignRequestIcon />
      </div>
      <Spin indicator={<LoadingIcon />} style={{ fontSize: 36 }} />
    </NfitifyModalComponent>
  );
};

export default ModalTransferringNft;
