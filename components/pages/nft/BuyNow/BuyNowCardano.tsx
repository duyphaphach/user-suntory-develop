import { FC, useEffect, useState } from 'react';
import { Typography, Spin, Row, Col, Space } from 'antd';
import { useTranslation } from 'next-i18next';
import NfityButtonComponent from '@components//Base/Button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { LoadingOutlined } from '@ant-design/icons';
import debounce from 'lodash/debounce';

import FormItem, { TYPE_INPUT } from 'components/FormItem';
import { MAX_LENGTH_TOTAL_COPIES, START_WITH_ZERO_REGEX } from '@common//constant';
import NumberFormat from '@components//NumberFormat';
import { isEmpty } from 'lodash';
import {
  calculateDiscountPrice,
  checkForCloseStore,
  convertCoinToDollar,
  greaterThanOrEqualTo,
  multipliedNumber,
} from 'utils';
import { useAppSelector } from '@common//customHook/store';
import { useStore } from 'react-redux';
import { selectCoinDecimal, selectMoonpayKey, selectTokenAddress } from 'redux/coin/selector';
import { defaultButton } from '@common//constant/buttonConfig';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import { selectWertConvertData } from 'redux/nft/selector';
import RenderCheckoutRow from '../RenderCheckoutRow';
import { calculatePriceDetail, calculateWertPriceDetail } from 'utils/fiat';
import { MAX_BUY_BOX_AMOUNT } from '@common//constant/box';
import AddFundsBtn from '../Fiat/AddFundsBtn';
import CheckoutInfo from '../CheckoutInfo';
import useCardanoChain from '@common//customHook/useCardanoChain';
import { getNamiService } from 'utils/cardano';
import BigNumber from 'bignumber.js';
import { selectAccountCardano, selectChainIdCardano } from 'redux/home/selector';

const { Paragraph } = Typography;

const antIcon = <LoadingOutlined style={{ fontSize: 24, color: 'white' }} spin />;

type NftProps = {
  nft?: any;
  onSubmit: any;
  isLoading: boolean;
  initialQuantity: any;
  coinRate?: any;
  onSubmitApprove: any;
  isLoadingApprove: boolean;
  statusApprove?: boolean;
  currentResellOrderItem?: any;
  formikRef?: any;
  initialDiscountCode?: string;
  initialDiscountPercent?: number;
  payment?: any;
  onChangePayment?: any;
  isBox?: boolean;
};

const BuyNowCardano: FC<NftProps> = ({
  nft,
  onSubmit,
  isLoading,
  initialQuantity = '',
  coinRate,
  statusApprove,
  currentResellOrderItem,
  formikRef,
  initialDiscountCode,
  initialDiscountPercent,
  payment,
  onChangePayment,
  isBox,
}) => {
  const { t } = useTranslation('common');
  const store = useStore();
  const account = useAppSelector(selectAccountCardano);
  const chainId = useAppSelector(selectChainIdCardano);

  const [initialValues, setInitialValues] = useState({
    quantity: initialQuantity || 1,
    unitPrice: 0,
    isValidBalance: false,
    discountCode: initialDiscountCode || undefined,
  });
  const [balance, setBalance] = useState<any>(0);
  const [initBalance, setInitBalance] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(initialDiscountPercent || 0);
  const { imageUrl, name } = nft;
  let currentSellOrder = nft.sellOrder;
  if (currentResellOrderItem) {
    currentSellOrder = currentResellOrderItem;
  }

  const { currencyName, currencyKey, fiatPayment: enableFiatPayment } = currentSellOrder || {};
  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));
  const currencyDecimal = useAppSelector(selectCoinDecimal(currencyKey));
  const moonpayKey = useAppSelector(selectMoonpayKey(currencyKey));
  const wertConvertData = useAppSelector(selectWertConvertData);
  const { ticker, fee_percent: feePercent, currency_miner_fee: currencyMinerFee } = wertConvertData || {};
  useEffect(() => {
    const { quantity } = formikRef.current?.values || {};
    let price = '';

    if (discountPercent) {
      price = calculateDiscountPrice(currentSellOrder?.price, discountPercent);
    } else {
      price = currentSellOrder?.price;
    }

    const cost = multipliedNumber(quantity, price);

    formikRef.current?.setFieldValue('isValidBalance', greaterThanOrEqualTo(balance, cost));
  }, [initialQuantity, balance, currentSellOrder, discountPercent, initBalance]);

  async function getBalance() {
    if (account) {
      try {
        const namiService = await getNamiService();

        const balances = await namiService.getBalance();
        if (balances) {
          setInitBalance(true);
          const balanceAda = new BigNumber(balances.default).dividedBy(10 ** currencyDecimal).toString();
          setBalance(balanceAda);
        }
      } catch (e) {}
    }
  }

  useEffect(() => {
    if (account && chainId) {
      getBalance();
    }
  }, [account, chainId, currencyDecimal, tokenAddress]);

  useEffect(() => {
    if (!isEmpty(nft)) {
      setInitialValues((prevState) => ({
        ...prevState,
        unitPrice: currentSellOrder?.price || 0,
      }));
    }
  }, [nft]);

  const onChangeFormItem = (setFieldValue?: any, name?: string) => async (inputValues: any) => {
    const { value } = inputValues;

    if (START_WITH_ZERO_REGEX.test(value)) {
      setFieldValue(name, '');
    } else {
      setFieldValue(name, value);
    }
    let priceAfterDiscount;
    if (discountPercent) {
      priceAfterDiscount = calculateDiscountPrice(currentSellOrder?.price, discountPercent);
    } else {
      priceAfterDiscount = currentSellOrder?.price;
    }

    if (multipliedNumber(value, priceAfterDiscount) <= balance) {
      setFieldValue('isValidBalance', true);
    } else {
      setFieldValue('isValidBalance', false);
    }
  };

  const handleSubmit = debounce(async (data: any) => {
    if (!onSubmit) {
      return;
    }
    const isStoreClose = await checkForCloseStore(store);
    if (!isStoreClose) {
      onSubmit({ ...data, discountPercent });
    }
  }, 500);

  const onSetMaxQuantity = (setFieldValue: any) => {
    setFieldValue('quantity', currentSellOrder?.saleQuantity - currentSellOrder?.soldQuantity ?? 0);
  };

  const isCrytoPayment = true;
  const disabledProceedByCrypto = isCrytoPayment && (!statusApprove || isLoading || !initBalance);
  const validationSchema = Yup.object().shape({
    quantity: Yup.number()
      .max(currentSellOrder?.saleQuantity - currentSellOrder?.soldQuantity, t('message.E42'))
      .test('exceedLimit', t('message.E129', { amount: MAX_BUY_BOX_AMOUNT }), (val: any) => {
        return !(isBox && val > MAX_BUY_BOX_AMOUNT);
      })
      .required(t('message.E26', { fieldName: t('nft_detail.quantity') })),
    isValidBalance: Yup.boolean().when(['quantity'], (quantity: any): any => {
      if (quantity && isCrytoPayment) {
        return Yup.boolean().oneOf([true], t('message.E45'));
      }
    }),
  });

  return (
    <div className="checkout">
      <CheckoutInfo
        title={t('nft_detail.modal_buy_now_title')}
        enableFiatPayment={enableFiatPayment}
        payment={payment}
        onChangePayment={onChangePayment}
        imageUrl={imageUrl}
        name={name}
      />
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        innerRef={formikRef}
      >
        {({ values, setFieldValue }) => {
          const { quantity, unitPrice } = values || {};
          const { subTotal, discountPrice, youWillPay } = calculatePriceDetail(quantity, unitPrice, discountPercent);
          const fiatPrice = multipliedNumber(unitPrice, ticker);
          const { fiatWillPay, providerFee, fiatWillPayBig } = calculateWertPriceDetail(
            quantity,
            unitPrice,
            discountPercent,
            ticker,
            currencyMinerFee,
            feePercent,
          );

          return (
            <Form className="default-form">
              <Row gutter={[16, 16]} align="top" justify="space-between">
                <Col>
                  <Paragraph>{t('nft_detail.text_price')}</Paragraph>
                </Col>
                <Col>
                  <div className="buy-now__input-section">
                    <NumberFormat
                      thousandSeparator
                      displayType="text"
                      value={values.unitPrice}
                      suffix={` ${currencyName}`}
                      className="ant-typography body2 price-n1"
                    />
                    <VirtualMoneyToUsd
                      className="ant-typography caption price-usd"
                      fixedDecimalScale
                      value={convertCoinToDollar(values.unitPrice, coinRate)}
                      rateVirtualMoney={coinRate}
                    />
                  </div>
                </Col>
              </Row>

              <Row gutter={[16, 16]} align="middle" justify="space-between">
                <Col>
                  <Paragraph>{t('nft_detail.quantity')}</Paragraph>
                </Col>
                <Col span={15}>
                  <div className="buy-now__input-section ant-typography body2 price-n1">1</div>
                </Col>
              </Row>

              <hr className="buy-now__hr--checkout" />
              <RenderCheckoutRow
                title={'nft_detail.text_you_will_pay'}
                crytoVal={youWillPay}
                currencyName={currencyName}
                fiatPayment={false}
                rate={coinRate}
                fiatVal={fiatWillPay}
              />
              {isCrytoPayment && (
                <ErrorMessage name="isValidBalance" className="error-text error-balance" component="div" />
              )}

              <Space className="button-wrapper w-100" direction="vertical" size={16}>
                {isCrytoPayment && moonpayKey && <AddFundsBtn data={moonpayKey} />}

                <NfityButtonComponent
                  data={{
                    ...defaultButton,
                    fontSize: 16,
                  }}
                  type="submit"
                  className={`button-submit`}
                  disabled={disabledProceedByCrypto}
                >
                  {isLoading || (!initBalance && <Spin indicator={antIcon} />)}
                  {t('nft_detail.text_procced_to_payment')}
                </NfityButtonComponent>
              </Space>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default BuyNowCardano;
