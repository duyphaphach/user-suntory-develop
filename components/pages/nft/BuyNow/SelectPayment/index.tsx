import { Row, Col, Space } from 'antd';
import { useTranslation } from 'next-i18next';
import CardIcon from 'public/svg/visa_card.svg';
import cx from 'classnames';
import { PAYMENT_TYPE } from '@common//constant/fiat';
import { useRouter } from 'next/router';
import { LANGUAGE } from '@common//constant';

const SelectPayment = ({ payment, onChange }: { payment: any; onChange: any }) => {
  const { t } = useTranslation('common');
  const router = useRouter();
  const isJpLocale = router.locale === LANGUAGE.JP;

  return (
    <Row className="buy-now__select-payment">
      <Col
        onClick={onChange(PAYMENT_TYPE.CRYPTO)}
        className={cx({ active: payment === PAYMENT_TYPE.CRYPTO })}
        span={12}
      >
        {t('fiat.payWithCrypto')}
      </Col>
      <Col onClick={onChange(PAYMENT_TYPE.FIAT)} className={cx({ active: payment === PAYMENT_TYPE.FIAT })} span={12}>
        <Space size={4}>
          {isJpLocale && <img src={CardIcon} alt="Debit Card" />}
          <div>{t('fiat.payWith')}</div>
          {!isJpLocale && <img src={CardIcon} alt="Debit Card" />}
        </Space>
      </Col>
    </Row>
  );
};
export default SelectPayment;
