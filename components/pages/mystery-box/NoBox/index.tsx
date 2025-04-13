import { useTranslation } from 'next-i18next';
import NoBoxIcon from 'public/svg/no-box.svg';
const NoBox = () => {
  const { t } = useTranslation('common');

  return (
    <div className="no-box">
      <img className="no-box__img" src={NoBoxIcon} alt="" />
      <div className="no-box__text">{t('box.noData')}</div>
    </div>
  );
};

export default NoBox;
