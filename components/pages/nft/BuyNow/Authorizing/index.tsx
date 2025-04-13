import { Image, Spin, Typography } from 'antd';
import { FC } from 'react';
import { useTranslation } from 'next-i18next';
import AuthorizingImage from 'public/images/authorizing.png';
import LoadingIcon from '@components//LoadingIcon';

const AuthorizingModal: FC<any> = () => {
  const { t } = useTranslation('common');

  return (
    <div className="authorizing">
      <Typography className="authorizing__title">{t('nft_detail.modal_step_2_title')}</Typography>
      <Typography className="authorizing__description">{t('nft_detail.modal_step_2_description')}</Typography>
      <Image className="authorizing__image" preview={false} src={AuthorizingImage} />
      <Spin indicator={<LoadingIcon />} />
    </div>
  );
};

export default AuthorizingModal;
