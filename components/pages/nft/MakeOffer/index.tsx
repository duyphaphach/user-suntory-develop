import { LoadingOutlined } from '@ant-design/icons';
import NfityButtonComponent from '@components//Base/Button';
import { useWeb3React } from '@web3-react/core';
import { Col, Row, Space, Spin, Typography } from 'antd';
import { ErrorMessage, Form, Formik } from 'formik';
import debounce from 'lodash/debounce';
import { useTranslation } from 'next-i18next';
import { FC, Fragment, useEffect, useState } from 'react';
import { useStore } from 'react-redux';
import * as Yup from 'yup';

import { DECIMAL_SCALE_PRICE, MAX_LENGTH_PRICE, MAX_LENGTH_TOTAL_COPIES } from '@common//constant';
import { defaultButton } from '@common//constant/buttonConfig';
import { useAppSelector } from '@common//customHook/store';
import NumberFormat from '@components//NumberFormat';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import FormItem, { TYPE_INPUT } from 'components/FormItem';
import { selectCoinDecimal, selectMoonpayKey, selectTokenAddress } from 'redux/coin/selector';
import WalletService from 'services/accounts/WalletService';
import { checkForCloseStore, convertCoinToDollar, multipliedNumber } from 'utils';
import AddFundsBtn from '../Fiat/AddFundsBtn';
import CheckoutInfo from '../CheckoutInfo';
import { getProvider } from 'utils/helpers';

const antIcon = <LoadingOutlined style={{ fontSize: 24, color: 'white' }} spin />;
const { Paragraph } = Typography;

type NftProps = {
  nft?: any;
  onSubmit: any;
  isLoading: boolean;
  isLoadingApprove?: boolean;
  coinRate?: any;
  onSubmitApprove?: any;
  statusApprove?: boolean;
  formikRef?: any;
};

const MakeOffer: FC<NftProps> = ({
  nft,
  onSubmit,
  isLoading,
  isLoadingApprove,
  coinRate = {},
  onSubmitApprove,
  statusApprove,
  formikRef,
}) => {
  const { t } = useTranslation('common');
  const store = useStore();

  const { chainId, connector, account, isActive } = useWeb3React();

  const library = getProvider(connector?.provider);

  const [initialValues, setInitialValues] = useState({
    unitPrice: '',
    quantity: '',
    isValidOffer: false,
  });
  const [balance, setBalance] = useState(0);

  const { imageUrl, name, expiredTime, sellOrder } = nft;

  const currencyKey = sellOrder?.currencyKey;
  const coinName = sellOrder?.currencyName;

  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));
  const currencyDecimal = useAppSelector(selectCoinDecimal(currencyKey));
  const moonpayKey = useAppSelector(selectMoonpayKey(currencyKey));

  const wallet = new WalletService().getInstance();

  const validationSchema = Yup.object().shape({
    unitPrice: Yup.number()
      .test('equal zero', t('message.E20'), (value) => value !== 0)
      .required(t('message.E26', { fieldName: t('nft_detail.unit_price') })),
    quantity: Yup.number()
      .min(1, t('message.E20'))
      .max(sellOrder?.saleQuantity - sellOrder?.soldQuantity, t('message.E42'))
      .required(t('message.E26', { fieldName: t('nft_detail.quantity') })),
    isValidOffer: Yup.boolean().when(['unitPrice', 'quantity'], (unitPrice: any, quantity: any): any => {
      if (quantity && unitPrice) {
        return Yup.boolean().oneOf([true], t('message.E45'));
      }
    }),
  });

  const handleSubmit = debounce(async (data: any) => {
    if (!onSubmit) {
      return;
    }

    const isStoreClose = await checkForCloseStore(store);
    if (!isStoreClose) {
      onSubmit(data);
    }
  }, 500);

  const onChangeFormItem = (field?: any, name?: string) => (inputValues: any) => {
    const { value } = inputValues;
    const { setFieldValue } = field;

    setFieldValue(name, value);
  };

  const onBlurFormItem = (field?: any, values?: any) => (event: any) => {
    const { quantity, unitPrice } = values;
    const { setFieldValue, setFieldTouched } = field;
    const { name } = event.target;

    setFieldTouched(name);

    if (multipliedNumber(quantity, unitPrice) <= balance) {
      setFieldValue('isValidOffer', true);
    } else {
      setFieldValue('isValidOffer', false);
    }
  };

  const onSetMaxQuantity = (setFieldValue: any) => {
    setFieldValue('quantity', sellOrder?.saleQuantity - sellOrder?.soldQuantity ?? 0);
  };

  const limitPrice = (inputObj: any) => {
    const { value } = inputObj;
    const integerPath = (value || '').split('.')[0];
    if (integerPath.length > MAX_LENGTH_PRICE) {
      return false;
    }
    return true;
  };

  async function getBalance() {
    if (account) {
      const balances = await wallet.getBalance(library, tokenAddress, account, currencyDecimal);

      if (balances) {
        setBalance(balances.balance);
      }
    }
  }

  useEffect(() => {
    if (isActive && chainId) {
      getBalance();
    }
  }, [account, chainId, isActive, currencyDecimal, tokenAddress]);

  return (
    <Fragment>
      <CheckoutInfo title={t('nft_detail.make_offer_modal_title')} imageUrl={imageUrl} name={name} nft={nft} />
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        innerRef={formikRef}
      >
        {({ values, ...field }) => (
          <Form className="default-form">
            <Row gutter={[16, 16]} justify="space-between">
              <Col>
                <Paragraph>{t('nft_detail.unit_price')}</Paragraph>
              </Col>
              <Col span={15}>
                <div className="make-offer__input-section">
                  <FormItem
                    name="unitPrice"
                    placeholder={t('nft_detail.make_offer_modal_enter_price')}
                    typeInput={TYPE_INPUT.NUMBER}
                    decimalScale={DECIMAL_SCALE_PRICE}
                    thousandSeparator
                    onValueChange={onChangeFormItem(field, 'unitPrice')}
                    onBlur={onBlurFormItem(field, values)}
                    isAllowed={limitPrice}
                    inputProps={{
                      suffix: ` ${coinName}`,
                    }}
                  />
                  <div className="sub-text">
                    <VirtualMoneyToUsd
                      value={convertCoinToDollar(values.unitPrice, coinRate)}
                      fixedDecimalScale
                      rateVirtualMoney={coinRate}
                    />
                  </div>
                </div>
              </Col>
            </Row>

            <Row gutter={[16, 16]} align="middle" justify="space-between">
              <Col>
                <Paragraph>{t('nft_detail.quantity')}</Paragraph>
              </Col>
              <Col span={15}>
                <div className="make-offer__input-section">
                  <FormItem
                    name="quantity"
                    placeholder={t('nft_detail.make_offer_modal_enter_quantity')}
                    typeInput={TYPE_INPUT.NUMBER}
                    inputProps={{
                      suffix: (
                        <NfityButtonComponent
                          handleOnClick={() => {
                            onSetMaxQuantity(field.setFieldValue);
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
                    onValueChange={onChangeFormItem(field, 'quantity')}
                    onBlur={onBlurFormItem(field, values)}
                    thousandSeparator
                    maxLength={MAX_LENGTH_TOTAL_COPIES}
                    decimalScale={0}
                  />
                </div>
              </Col>
            </Row>

            <hr />

            <Row gutter={[16, 16]} align="top" justify="space-between">
              <Col>
                <Paragraph>{t('nft_detail.make_offer_modal_offer_amount')}</Paragraph>
              </Col>
              <Col span={15}>
                <div className="make-offer__input-section">
                  <Paragraph>
                    <NumberFormat
                      thousandSeparator
                      displayType="text"
                      suffix={` ${coinName}`}
                      value={multipliedNumber(values.quantity, values.unitPrice)}
                    />
                  </Paragraph>

                  <Paragraph className="sub-text">
                    <VirtualMoneyToUsd
                      value={convertCoinToDollar(multipliedNumber(values.quantity, values.unitPrice), coinRate)}
                      fixedDecimalScale
                      rateVirtualMoney={coinRate}
                    />
                  </Paragraph>
                </div>
              </Col>
            </Row>

            <Row gutter={[16, 16]} align="top" justify="space-between">
              <Col>
                <Paragraph>{t('nft_detail.text_wallet_balance')}</Paragraph>
              </Col>
              <Col span={15}>
                <div className="make-offer__input-section">
                  <Paragraph>
                    <NumberFormat
                      thousandSeparator
                      displayType="text"
                      suffix={` ${nft.sellOrder?.currencyName}`}
                      value={balance}
                    />
                  </Paragraph>
                </div>
              </Col>
            </Row>

            <Row gutter={[16, 16]} align="top" justify="space-between">
              <Col>
                <Paragraph>{t('nft_detail.make_offer_modal_expired_duration')}</Paragraph>
              </Col>
              <Col span={15}>
                <div className="make-offer__input-section">
                  <Paragraph className="text-duration">
                    {t('nft_detail.make_offer_modal_expired', {
                      expired: expiredTime / 60 / 60,
                    })}
                  </Paragraph>
                </div>
              </Col>
            </Row>

            <ErrorMessage name="isValidOffer" className="error-text error-balance" component="div" />
            <Space direction="vertical" className="button-wrapper w-100" size={16}>
              {!statusApprove && (
                <NfityButtonComponent
                  data={{
                    ...defaultButton,
                    fontSize: 16,
                  }}
                  className={`button-approve ${isLoadingApprove ? 'opacity' : ''}`}
                  handleOnClick={() => onSubmitApprove(values)}
                  disabled={!statusApprove && isLoadingApprove}
                >
                  {isLoadingApprove && <Spin indicator={antIcon} />} {t('common.approve_currency')}
                </NfityButtonComponent>
              )}

              {moonpayKey && <AddFundsBtn data={moonpayKey} />}

              <NfityButtonComponent
                data={{
                  ...defaultButton,
                  fontSize: 16,
                }}
                type="submit"
                disabled={!statusApprove || isLoading}
              >
                {isLoading && <Spin indicator={antIcon} />} {t('nft_detail.button_make_offer')}
              </NfityButtonComponent>
            </Space>
          </Form>
        )}
      </Formik>
    </Fragment>
  );
};

export default MakeOffer;
