import NfitifyModalComponent from 'components/Base/Modal';
import { FC } from 'react';
import { Typography, Image } from 'antd';
import { useTranslation } from 'next-i18next';
import Danger from 'public/svg/danger.svg';

const { Title, Paragraph } = Typography;

const Processing: FC<any> = ({ visible, handleOnCancel }) => {
  const { t } = useTranslation('common');
  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={handleOnCancel}
      wrapClassName="header__modal processing-modal"
      width={550}
      showIconClose
      destroyOnClose
    >
      <Title level={5}>{t('common.cannot_proceed')}</Title>
      <Paragraph>{t('common.processing')}</Paragraph>
      <Image preview={false} src={Danger} alt="Danger" />
    </NfitifyModalComponent>
  );
};

export default Processing;
