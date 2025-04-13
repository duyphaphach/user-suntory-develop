import { FC, useEffect, useState } from 'react';
import { Typography, Spin, Row, Col, Space, Image } from 'antd';
import { useTranslation } from 'next-i18next';
import NfityButtonComponent from '@components//Base/Button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { LoadingOutlined } from '@ant-design/icons';
import debounce from 'lodash/debounce';

import FormItem, { TYPE_INPUT } from 'components/FormItem';
import {
  CURRENCY_KEY,
  CURRENT_WALLET,
  IS_DEV_MODE,
  MAX_LENGTH_TOTAL_COPIES,
  START_WITH_ZERO_REGEX,
} from '@common//constant';
import NumberFormat from '@components//NumberFormat';
import { get, isEmpty } from 'lodash';
import {
  calculateDiscountPrice,
  checkForCloseStore,
  convertCoinToDollar,
  greaterThanOrEqualTo,
  multipliedNumber,
} from 'utils';
import WalletService from 'services/accounts/WalletService';
import { useAppSelector } from '@common//customHook/store';
import { useStore } from 'react-redux';
import { selectCoinDecimal, selectMoonpayKey, selectTokenAddress } from 'redux/coin/selector';
import { useWeb3React } from '@web3-react/core';
import { defaultButton } from '@common//constant/buttonConfig';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import SelectDiscount from '@components//SelectDiscount';
import { selectWertConvertData } from 'redux/nft/selector';
import HelpIconTooltip from '@components//Tooltip/HelpIconTooltip';
import RenderCheckoutRow from '../RenderCheckoutRow';
import { calculatePriceDetail, calculateWertPriceDetail } from 'utils/fiat';
import {
  CROSSMINT_NATIVE_TOKEN_COLLECTION_ID,
  CROSSMINT_NATIVE_TOKEN_PROJECT_ID,
  CROSSMINT_TOKEN_COLLECTION_ID,
  CROSSMINT_TOKEN_PROJECT_ID,
  MINIMUM_FIAT_PAYMENT,
  PAYMENT_TYPE,
} from '@common//constant/fiat';
import { BtnInvalid } from '../NftDetailButton/ActionsButton';
import { MAX_BUY_BOX_AMOUNT } from '@common//constant/box';
import AddFundsBtn from '../Fiat/AddFundsBtn';
import CheckoutInfo from '../CheckoutInfo';
import { getProvider } from 'utils/helpers';
import { CrossmintPaymentElement } from '@crossmint/client-sdk-react-ui';
import BigNumber from 'bignumber.js';
import EllipsisText from '@components//EllipsisText';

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
  crossmintData?: {
    config: { data?: []; addr?: []; strs?: []; signatures?: [] };
    internalTxId: string;
  };
  setCrossMintOrderId?: any;
  setYouWillPay?: any;
};

const BuyNow: FC<NftProps> = ({
  nft,
  onSubmit,
  isLoading,
  initialQuantity = '',
  coinRate,
  onSubmitApprove,
  isLoadingApprove,
  statusApprove,
  currentResellOrderItem,
  formikRef,
  initialDiscountCode,
  initialDiscountPercent,
  payment,
  onChangePayment,
  isBox,
  crossmintData,
  setCrossMintOrderId,
  setYouWillPay,
}) => {
  const { t } = useTranslation('common');
  const store = useStore();
  const { connector, account, chainId, isActive } = useWeb3React();
  const accountWeb2 = useAppSelector((state) => state.AuthenSlice?.address);
  const currentWallet = useAppSelector((state) => state.AuthenSlice?.currentWallet);
  const library = getProvider(connector?.provider);
  const [initialValues, setInitialValues] = useState({
    quantity: initialQuantity || 1,
    unitPrice: 0,
    isValidBalance: false,
    discountCode: initialDiscountCode || undefined,
  });
  const [balance, setBalance] = useState(0);
  const [initBalance, setInitBalance] = useState(false);
  const [isLoadingBuy, setIsLoadingBuy] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(initialDiscountPercent || 0);
  const { imageUrl, name } = nft;
  let currentSellOrder = nft.sellOrder;
  if (currentResellOrderItem) {
    currentSellOrder = currentResellOrderItem;
  }

  const {
    currencyName,
    currencyKey,
    listDiscountPublic,
    sellOrderId,
    showDiscount,
    fiatPayment: enableFiatPayment,
  } = currentSellOrder || {};
  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));
  const currencyDecimal = useAppSelector(selectCoinDecimal(currencyKey));
  const moonpayKey = useAppSelector(selectMoonpayKey(currencyKey));
  const wertConvertData = useAppSelector(selectWertConvertData);
  const { ticker, fee_percent: feePercent, currency_miner_fee: currencyMinerFee } = wertConvertData || {};
  const wallet = new WalletService().getInstance();
  // const [crossMintGass, setCrossMintGass] = useState<any>(null);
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
      const balances = await wallet.getBalance(library, tokenAddress, account, currencyDecimal);

      if (balances) {
        setInitBalance(true);
        setBalance(balances.balance);
      }
    }
  }

  useEffect(() => {
    if (isActive && chainId) {
      getBalance();
    }
  }, [account, chainId, isActive, currencyDecimal, tokenAddress]);

  useEffect(() => {
    if (payment == PAYMENT_TYPE.FIAT) {
      setIsLoadingBuy(true);
    } else {
      setIsLoadingBuy(false);
    }
  }, [payment]);

  useEffect(() => {
    if (!isEmpty(nft)) {
      setInitialValues((prevState) => ({
        ...prevState,
        unitPrice: currentSellOrder?.price,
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
  }, 1000);

  const onSetMaxQuantity = (setFieldValue: any) => {
    setFieldValue('quantity', currentSellOrder?.saleQuantity - currentSellOrder?.soldQuantity ?? 0);
  };

  const setDiscountCode = () => (dataForm: any) => {
    const { discountCode, discountPercent } = dataForm || {};

    setDiscountPercent(discountPercent);

    setInitialValues((prevState) => ({
      ...prevState,
      discountCode,
    }));
  };
  const isCrytoPayment = payment === PAYMENT_TYPE.CRYPTO;
  const isFiatPayment = payment === PAYMENT_TYPE.FIAT;

  // const getWertConvertData = (data: any) => {
  //   if (currentResellOrderItem) {
  //     const dataBuyResell = getBuyResellData({
  //       nft,
  //       dataTmpPurchaseResell: data,
  //       nftResellOrder: currentResellOrderItem,
  //       coinDecimal: currencyDecimal,
  //       chainId,
  //       amount: 1,
  //       tokenAddress,
  //       currentAccount: account,
  //       isFiat: true,
  //     });
  //     const { price, priceUnconverted } = getPriceAndPriceUnconverted(currentSellOrder, null, currencyDecimal);
  //     const params = {
  //       dataBuyResell,
  //       receiver: account,
  //       nftifyExchangeAddress,
  //       cost: priceUnconverted,
  //       internalTxId: data._id,
  //     };
  //     dispatch(getWertConvertStart(params));
  //     return;
  //   }
  //   const { price, priceUnconverted } = getPriceAndPriceUnconverted(nft?.sellOrder, null, currencyDecimal);
  //   const dataBuyNow = getBuyNowData({
  //     data: nft,
  //     buyNowApiData: data,
  //     tokenAddress,
  //     price,
  //     amount: 1,
  //     account,
  //     chainId,
  //     isFiat: true,
  //   });
  //   const params = {
  //     dataBuyNow,
  //     receiver: account,
  //     nftifyExchangeAddress,
  //     cost: priceUnconverted,
  //     internalTxId: data._id,
  //   };

  //   dispatch(getWertConvertStart(params));
  // };

  // useEffect(() => {
  //   if (enableFiatPayment && account) {
  //     if (currentResellOrderItem) {
  //       const params = {
  //         nftOrderResellId: _id,
  //         resellBuySalt: 0,
  //         nftName: 'string',
  //         imageUrl: 'string',
  //         networkAddress: account,
  //         quantity: 0,
  //         price: 'string',
  //         royaltyFee: 0,
  //         buyerEmail: 'string',
  //         type: 0,
  //         exchangeRate: 0,
  //         paymentType: PAYMENT_TYPE.FIAT,
  //         paidAmountFiat: 'string',
  //       };
  //       dispatch(getBuyResellTempDataStart({ params, callback: getWertConvertData }));
  //       return;
  //     }

  //     const params = {
  //       amount: 1,
  //       chainId: chainId,
  //       contractAddress: nftifyExchangeAddress,
  //       discountPercent: 0,
  //       exchangeRate: 0,
  //       reciever: account,
  //       saleOrderSalt: '1645667750',
  //       salt: '1646022716',
  //       sellOrderId: sellOrderId,
  //       shippingInfo: {},
  //       tokenID: tokenAddress,
  //       txId: '',
  //       type: 0,
  //       paymentType: PAYMENT_TYPE.FIAT,
  //       purchaseType: getPurchaseType(isBox),
  //     };
  //     dispatch(getBuyTempDataStart({ params, callback: getWertConvertData }));
  //   }
  // }, []);

  useEffect(() => {
    if (isFiatPayment) {
      const values = formikRef.current?.values;
      handleSubmit(values);
    }
  }, [JSON.stringify(formikRef.current?.values), isFiatPayment]);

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

  // const mintConfig = {
  //   totalPrice: new BigNumber(get(crossmintData, ['config', 'data', 3]))
  //     .multipliedBy(new BigNumber(get(crossmintData, ['config', 'data', 5], 1)))
  //     .dividedBy(10 ** currencyDecimal)
  //     .toString(),
  //   ...crossmintData?.config,
  // };
  // console.log('🚀 ~ mintConfig:', mintConfig);

  // useEffect(() => {
  //   if (crossMintGass?.subTotal) {
  //     const handleUpdateCrossmintData = async () => {
  //       await updateCrossmintData(crossMintGass, crossmintData?.internalTxId);
  //     };
  //     handleUpdateCrossmintData();
  //   }
  // }, [crossMintGass]);

  // useEffect(() => {
  //   if (crossMintOrderId?.orderIdentifier) {
  //     const handleUpdateCrossmintData = async () => {
  //       await updateCrossmintData(crossMintOrderId, crossmintData?.internalTxId);
  //     };
  //     handleUpdateCrossmintData();
  //   }
  // }, [crossMintOrderId]);

  const handleCallbackCrossMint = async (event: any) => {
    console.log('🚀 ~ handleCallbackCrossMint ~ event:', event);
    if (event.type == 'quote:status.changed') {
      setTimeout(() => {
        setIsLoadingBuy(false);
      }, 10000);
    }
    if (event.type == 'payment:process.started') {
      setIsLoadingBuy(true);
      // const priceData = event?.payload?.lineItems?.[0];
      // const data = {
      //   gassFee: priceData?.gasFee?.amount,
      //   subTotal: priceData?.price?.amount,
      //   total: event?.payload?.totalPrice?.amount,
      // };
      // setCrossMintGass(data);
    }
    if (event.type == 'payment:process.succeeded') {
      const orderIdentifier = event?.payload?.orderIdentifier;
      setCrossMintOrderId(orderIdentifier);
    }
  };
  console.log('currencyDecimal', currencyDecimal);
  console.log('mint', {
    totalPrice: new BigNumber(get(crossmintData, ['config', 'data', 3]))
      .multipliedBy(new BigNumber(get(crossmintData, ['config', 'data', 5], 1)))
      .dividedBy(10 ** currencyDecimal)
      .toString(),
    ...crossmintData?.config,
  });
  /*
  console.log('CROSSMINT_PROJECT_ID', CROSSMINT_PROJECT_ID);
  console.log('CROSSMINT_COLLECTION_ID', CROSSMINT_COLLECTION_ID);
  console.log('crossmintData', JSON.stringify(crossmintData));
  console.log('totalPrice',{
    totalPrice: new BigNumber(get(crossmintData, ['config', 'data', 3]))
      .multipliedBy(new BigNumber(get(crossmintData, ['config', 'data', 5], 1)))
      .dividedBy(10 ** currencyDecimal)
      .toString(),
    ...crossmintData?.config,
  })
  console.log('crossmintData',crossmintData)
  console.log('CROSSMINT_PROJECT_ID',CROSSMINT_PROJECT_ID)
  console.log('CROSSMINT_COLLECTION_ID',CROSSMINT_COLLECTION_ID)
  */
  return (
    <div className="checkout">
      <CheckoutInfo
        title={t('nft_detail.modal_buy_now_title')}
        enableFiatPayment={enableFiatPayment}
        payment={payment}
        onChangePayment={!isLoading ? (value: number) => onChangePayment(value) : () => {}}
        // onChangePayment={
        //   !isLoading
        //     ? (value: number) => {
        //         if (value === PAYMENT_TYPE.FIAT) {
        //           console.log('ccccccccc', value);
        //           setIsLoadingBuy(true);
        //         } else {
        //           console.log('dddd', value);
        //           setIsLoadingBuy(false);
        //         }
        //         onChangePayment(value);
        //       }
        //     : () => {}
        // }
        imageUrl={imageUrl}
        name={name}
        nft={nft}
      />
      <Spin spinning={isLoadingBuy} wrapperClassName="checkout-form">
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          innerRef={formikRef}
        >
          {({ values, setFieldValue, handleSubmit: onSubmit }) => {
            const { quantity, unitPrice } = values || {};
            const { subTotal, discountPrice, youWillPay } = calculatePriceDetail(quantity, unitPrice, discountPercent);
            setYouWillPay(youWillPay);
            const { fiatSubTotal, fiatDiscount, fiatWillPay, fiatWillPayBig } = calculateWertPriceDetail(
              quantity,
              unitPrice,
              discountPercent,
              coinRate,
              currencyMinerFee || 0,
              feePercent || 0,
            );
            const disabledProceedByFiat = isFiatPayment && fiatWillPayBig.isLessThan(MINIMUM_FIAT_PAYMENT);

            return (
              <Form className="default-form">
                <Row gutter={[16, 16]} align="middle" justify="space-between" style={{ marginTop: 0 }}>
                  <Col>
                    <Paragraph>{t('nft_detail.make_offer_modal_item')}</Paragraph>
                  </Col>
                  <Col span={18}>
                    <div className="checkout__info">
                      <EllipsisText className="ant-typography" text={name} />
                      <Image src={imageUrl} alt={name} preview={false} />
                    </div>
                  </Col>
                </Row>
                <Row gutter={[16, 16]} align="top" justify="space-between">
                  <Col>
                    <Paragraph>{t('nft_detail.text_price')}</Paragraph>
                    {isFiatPayment && ticker && (
                      <Space size={4} className="buy-now__fiat-rate">
                        <Paragraph>{`1 ${currencyName} = $${ticker}`}</Paragraph>
                        <HelpIconTooltip title="fiat.priceTooltip" />
                      </Space>
                    )}
                  </Col>
                  <Col>
                    <div className="buy-now__input-section">
                      {/* {isFiatPayment ? (
                      <NumberFormat
                        thousandSeparator
                        displayType="text"
                        value={fiatPrice}
                        prefix="$"
                        decimalScale={2}
                        className="ant-typography body2 price-n1"
                      />
                    ) : ( */}
                      <>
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
                      </>
                      {/* )} */}
                    </div>
                  </Col>
                </Row>

                <Row gutter={[16, 16]} align="middle" justify="space-between">
                  <Col>
                    <Paragraph>{t('nft_detail.quantity')}</Paragraph>
                  </Col>
                  <Col span={15}>
                    <div className="buy-now__input-section">
                      <FormItem
                        name="quantity"
                        placeholder={t('nft_detail.make_offer_modal_enter_quantity')}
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
                        onValueChange={(inputValues: any) => {
                          onChangeFormItem(setFieldValue, 'quantity')(inputValues);
                          if (isFiatPayment) {
                            handleSubmit({ ...values, quantity: inputValues.value });
                          }
                        }}
                        maxLength={MAX_LENGTH_TOTAL_COPIES}
                        decimalScale={0}
                      />
                    </div>
                  </Col>
                </Row>

                {!currentResellOrderItem && !!showDiscount && (
                  <Row gutter={[16, 16]} align="middle" justify="space-between">
                    <Col>
                      <Paragraph>{t('discount.discountCode')}</Paragraph>
                    </Col>
                    <Col span={15}>
                      <div className="buy-now__input-section">
                        <SelectDiscount
                          values={values}
                          setValues={setDiscountCode()}
                          listDiscount={listDiscountPublic}
                          sellOrderId={sellOrderId}
                          setDiscountPercent={(value: number) => {
                            setDiscountPercent(value);

                            if (isFiatPayment) {
                              handleSubmit(values);
                            }
                          }}
                        />
                      </div>
                    </Col>
                  </Row>
                )}

                {values.discountCode && (
                  <>
                    <hr />
                    <RenderCheckoutRow
                      title={'common.subTotal'}
                      crytoVal={subTotal}
                      currencyName={currencyName}
                      fiatVal={fiatSubTotal}
                      fiatPayment={isFiatPayment}
                      rate={coinRate}
                    />
                    <RenderCheckoutRow
                      title={'discount.discountAmount'}
                      crytoVal={discountPrice}
                      currencyName={currencyName}
                      fiatVal={fiatDiscount}
                      fiatPayment={isFiatPayment}
                      rate={coinRate}
                    />
                  </>
                )}
                {/* {isFiatPayment && (
                <>
                  <RenderCheckoutRow
                    fiatPayment
                    fiatVal={currencyMinerFee}
                    customColTitle={
                      <Space size={4}>
                        <Paragraph>{t('fiat.blockchainFee')}</Paragraph>
                        <HelpIconTooltip title="fiat.blockchainFeeTooltip" />
                      </Space>
                    }
                  />
                  <RenderCheckoutRow
                    fiatPayment
                    fiatVal={providerFee}
                    customColTitle={
                      <Space size={4}>
                        <Paragraph>{t('fiat.exchangeProviderFee', { percent: feePercent * 100 || '' })}</Paragraph>
                        <HelpIconTooltip title="fiat.exchangeProviderFeeTooltip" />
                      </Space>
                    }
                  />
                </>
              )} */}
                <hr className="buy-now__hr--checkout" />
                <RenderCheckoutRow
                  title={isFiatPayment ? 'common.total' : 'nft_detail.text_you_will_pay'}
                  crytoVal={youWillPay}
                  currencyName={currencyName}
                  fiatPayment={isFiatPayment}
                  rate={coinRate}
                  fiatVal={fiatWillPay}
                />
                {isFiatPayment && (
                  <div>
                    <p>Note:</p>
                    <p>1. Payment gateway fee will be added to the price above</p>
                    <p>2. Gas fee is applicable for this transaction</p>
                  </div>
                )}
                {isCrytoPayment && (
                  <ErrorMessage name="isValidBalance" className="error-text error-balance" component="div" />
                )}

                <Space className="button-wrapper w-100" direction="vertical" size={16}>
                  {!statusApprove && isCrytoPayment && (
                    <NfityButtonComponent
                      data={{
                        ...defaultButton,
                        fontSize: 16,
                      }}
                      className={`button-submit button-approve ${isLoadingApprove ? 'opacity' : ''}`}
                      disabled={!statusApprove && isLoadingApprove}
                      handleOnClick={() => onSubmitApprove(values)}
                    >
                      {isLoadingApprove && <Spin indicator={antIcon} size="small" />} {t('common.approve_currency')}
                    </NfityButtonComponent>
                  )}
                  {isCrytoPayment && moonpayKey && <AddFundsBtn data={moonpayKey} />}

                  {!!isCrytoPayment ? (
                    disabledProceedByFiat ? (
                      <BtnInvalid
                        tooltip={'fiat.disabledProceedTooltip'}
                        text="nft_detail.text_procced_to_payment"
                        objTooltip={{ amount: MINIMUM_FIAT_PAYMENT }}
                      />
                    ) : (
                      <NfityButtonComponent
                        data={{
                          ...defaultButton,
                          fontSize: 16,
                        }}
                        // type="submit"
                        className={`button-submit`}
                        disabled={disabledProceedByCrypto}
                        handleOnClick={() => {
                          onChangePayment(PAYMENT_TYPE.CRYPTO)();
                          onSubmit();
                        }}
                      >
                        {isLoading || (!initBalance && <Spin indicator={antIcon} />)}
                        {t('nft_detail.text_procced_to_payment')}
                      </NfityButtonComponent>
                    )
                  ) : null}
                </Space>
              </Form>
            );
          }}
        </Formik>
        {isFiatPayment && crossmintData && (
          <>
            {/* <CrossmintPayButton
            projectId={CROSSMINT_PROJECT_ID}
            collectionId={CROSSMINT_COLLECTION_ID}
            environment={IS_DEV_MODE ? 'staging' : 'production'}
            mintConfig={{
              totalPrice: new BigNumber(get(crossmintData, ['config', 'data', 3]))
                .multipliedBy(new BigNumber(get(crossmintData, ['config', 'data', 5], 1)))
                .dividedBy(10 ** currencyDecimal)
                .toString(),
              ...crossmintData?.config,
            }}
            mintTo={currentWallet === CURRENT_WALLET.WEB2 ? accountWeb2 : account}
            className="button-xmint"
            whPassThroughArgs={JSON.stringify({
              internalTxId: crossmintData?.internalTxId,
            })}
            disabled={!crossmintData || isLoading}
          /> */}
            <CrossmintPaymentElement
              projectId={
                currencyKey === CURRENCY_KEY.ETHEREUM ? CROSSMINT_NATIVE_TOKEN_PROJECT_ID : CROSSMINT_TOKEN_PROJECT_ID
              }
              collectionId={
                currencyKey === CURRENCY_KEY.ETHEREUM
                  ? CROSSMINT_NATIVE_TOKEN_COLLECTION_ID
                  : CROSSMINT_TOKEN_COLLECTION_ID
              }
              environment={IS_DEV_MODE ? 'staging' : 'production'}
              onEvent={(event) => {
                handleCallbackCrossMint(event);
              }}
              cardWalletPaymentMethods={['apple-pay', 'google-pay']}
              // emailInputOptions={{
              //   show: true,
              // }}
              mintConfig={{
                totalPrice: new BigNumber(get(crossmintData, ['config', 'data', 3]))
                  .multipliedBy(new BigNumber(get(crossmintData, ['config', 'data', 5], 1)))
                  .dividedBy(10 ** currencyDecimal)
                  .toString(),
                ...crossmintData?.config,
              }}
              recipient={{
                wallet: currentWallet === CURRENT_WALLET.WEB2 ? accountWeb2 : account,
              }}
              // className="button-xmint"
              whPassThroughArgs={JSON.stringify({
                internalTxId: crossmintData?.internalTxId,
              })}
              // disabled={!crossmintData || isLoading}
            />
          </>
        )}
      </Spin>
    </div>
  );
};

export default BuyNow;
