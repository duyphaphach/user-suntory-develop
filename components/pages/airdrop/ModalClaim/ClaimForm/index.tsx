import CheckoutInfo from '../../../nft/CheckoutInfo';
import { Formik, Form, FormikProps } from 'formik';
import { useTranslation } from 'react-i18next';
import { Col, Row, Space, Typography } from 'antd';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import NfityButtonComponent from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import { MAX_LENGTH_TOTAL_COPIES } from '@common//constant';
import { claimAirdropSchema } from '@common//constant/validationSchema';
import { MAX_CLAIM_ONE_TIME } from '@common//constant/airdrop';
import { useEffect, useRef, useState } from 'react';
import { selectAirdropDetail } from 'redux/airdrop/selector';
import { useAppSelector } from '@common//customHook/store';
import { getAvaiableClaimApi } from 'services/Airdrop';
import { minusNumber } from 'utils';
const { Paragraph } = Typography;

interface PropsType {
  onSubmit: any;
}

const ClaimForm = ({ onSubmit }: PropsType) => {
  const { t } = useTranslation('common');
  const airdropData: any = useAppSelector(selectAirdropDetail);

  const [limited, setLimited] = useState();
  const [maxClaimValue, setMaxClaimValue] = useState<any>(0);

  const { _id, imageUrl, name, claimLimit, totalQuantity, totalClaimed } = airdropData || {};

  const availableCopy = minusNumber(totalQuantity, totalClaimed);

  const { limit, quantity } = claimLimit || {};

  const getAvaiableClaim = async () => {
    const res = await getAvaiableClaimApi({ sellOrderId: _id });
    if (res?.meta?.code === 0) {
      const limitation = res?.data?.availableClaim;
      setLimited(limitation);
      const maxClaim = limitation < MAX_CLAIM_ONE_TIME ? limitation : MAX_CLAIM_ONE_TIME;
      setMaxClaimValue(availableCopy < maxClaim ? availableCopy : maxClaim);
    } else {
      setMaxClaimValue(availableCopy < MAX_CLAIM_ONE_TIME ? availableCopy : MAX_CLAIM_ONE_TIME);
    }
  };

  useEffect(() => {
    if (limit) {
      getAvaiableClaim();
    } else {
      setMaxClaimValue(availableCopy < MAX_CLAIM_ONE_TIME ? availableCopy : MAX_CLAIM_ONE_TIME);
    }
  }, [limit, quantity, availableCopy]);

  const formikRef = useRef<FormikProps<any>>(null);

  const initialValues = { quantity: '' };

  useEffect(() => {
    const currentQuantity = formikRef?.current?.values?.quantity;
    if (!currentQuantity || currentQuantity === '0') {
      formikRef?.current?.setFieldValue('quantity', maxClaimValue);
    }
  }, [maxClaimValue]);

  const onSetMaxQuantity = (setFieldValue: any) => {
    setFieldValue('quantity', maxClaimValue);
  };

  return (
    <div className="checkout ">
      <CheckoutInfo title={t('claim.title')} imageUrl={imageUrl} name={name} />
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={claimAirdropSchema(t, maxClaimValue)}
        onSubmit={onSubmit}
        innerRef={formikRef}
      >
        {({ setFieldValue }) => (
          <Form className="default-form modal-form__vertical claim-airdrop-form">
            <Row gutter={[16, 16]} align="middle" justify="space-between">
              <Col>
                <Paragraph>{t('nft_detail.quantity')}</Paragraph>
              </Col>
              <Col span={15}>
                <div className="buy-now__input-section">
                  <FormItem
                    name="quantity"
                    placeholder={t('airdrop.enterQuantity')}
                    typeInput={TYPE_INPUT.NUMBER}
                    thousandSeparator
                    inputProps={{
                      suffix: (
                        <NfityButtonComponent
                          handleOnClick={() => {
                            onSetMaxQuantity(setFieldValue);
                          }}
                          data={{
                            ...defaultButton,
                            fontSize: 15,
                          }}
                        >
                          {t('common.max')}
                        </NfityButtonComponent>
                      ),
                    }}
                    maxLength={MAX_LENGTH_TOTAL_COPIES}
                    decimalScale={0}
                  />
                </div>
              </Col>
            </Row>
            {limit && <div className="modal-claim__total">{t('claim.totalClaim', { amount: limited })}</div>}

            <Space className="button-wrapper w-100" direction="vertical" size={16}>
              <NfityButtonComponent
                data={{
                  ...defaultButton,
                  fontSize: 16,
                }}
                type="submit"
                className={`button-submit`}
                disabled={maxClaimValue === 0}
              >
                {t('claim.cta')}
              </NfityButtonComponent>
            </Space>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ClaimForm;
