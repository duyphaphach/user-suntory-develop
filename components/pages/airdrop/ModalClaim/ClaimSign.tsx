import LoadingIcon from '@components//LoadingIcon';
import { Spin, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const ClaimSign = () => {
  const { t } = useTranslation('common');
  return (
    <>
      <Title level={5}>{t('nft_detail.modal_step_4_title')}</Title>
      <div className="center">
        <div className="text-content--large">{t('claim.claimDes')}</div>
        <div className="mt-24">
          <Spin indicator={<LoadingIcon />} />
        </div>
      </div>
    </>
  );
};

export default ClaimSign;
