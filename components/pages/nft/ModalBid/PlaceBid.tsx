import { FC, useEffect, useState } from 'react';
import { Typography, Spin, Row, Col, Space } from 'antd';
import { useTranslation } from 'next-i18next';
import NfityButtonComponent from '@components//Base/Button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { LoadingOutlined } from '@ant-design/icons';
import debounce from 'lodash/debounce';
import cx from 'classnames';

import {
  checkForCloseStore,
  convertCoinToDollar,
  formatCommaNumber,
  getPrefillBidValue,
  greaterThanOrEqualTo,
} from 'utils';
import WalletService from 'services/accounts/WalletService';
import { useAppSelector } from '@common//customHook/store';
import { useStore } from 'react-redux';
import { selectCoinDecimal, selectMoonpayKey, selectTokenAddress } from 'redux/coin/selector';
import { useWeb3React } from '@web3-react/core';
import { defaultButton } from '@common//constant/buttonConfig';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import FormItem, { TYPE_INPUT } from '@components//FormItem';
import { isEmpty } from 'lodash';
import { DECIMAL_SCALE_PRICE } from '@common//constant';
import AddFundsBtn from '../Fiat/AddFundsBtn';
import { getProvider } from 'utils/helpers';

const { Title } = Typography;

const antIcon = <LoadingOutlined style={{ fontSize: 24, color: 'white' }} spin />;

type NftProps = {
  nft?: any;
  onSubmit: any;
  isLoading: boolean;
  coinRate?: any;
  onSubmitApprove: any;
  isLoadingApprove: boolean;
  statusApprove?: boolean;
  currentResellOrderItem?: any;
  formikRef?: any;
};

const PlaceBid: FC<NftProps> = ({
  nft,
  onSubmit,
  isLoading,
  coinRate,
  onSubmitApprove,
  isLoadingApprove,
  statusApprove,
  currentResellOrderItem,
  formikRef,
}) => {
  const { t } = useTranslation('common');
  const store = useStore();

  const { connector, account, chainId, isActive } = useWeb3React();
  const library = getProvider(connector?.provider);
  const [initialValues, setInitialValues] = useState({
    bid: '',
    isValidBalance: false,
  });
  const [balance, setBalance] = useState('--');
  const [initBalance, setInitBalance] = useState(false);

  let currentSellOrder = nft.sellOrder;
  if (currentResellOrderItem) {
    currentSellOrder = currentResellOrderItem;
  }

  const { currencyName, currencyKey, incrementPercent, price, highestBid } = currentSellOrder || {};

  const tokenAddress = useAppSelector(selectTokenAddress(currencyKey));
  const currencyDecimal = useAppSelector(selectCoinDecimal(currencyKey));
  const moonpayKey = useAppSelector(selectMoonpayKey(currencyKey));

  const wallet = new WalletService().getInstance();

  const validationSchema = Yup.object().shape({
    bid: Yup.number()
      .positive(t('message.E20'))
      .required(t('message.E26', { fieldName: t('bid.bidAmount') })),
    isValidBalance: Yup.boolean().when(['bid'], (bid: any): any => {
      if (bid) {
        return Yup.boolean().oneOf(
          [true],
          t('bid.bidWarning', {
            amount: formatCommaNumber(initialValues.bid),
            currency: currencyName,
          }),
        );
      }
    }),
  });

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
    if (!isEmpty(nft)) {
      setInitialValues((prevState) => ({
        ...prevState,
        bid:
          highestBid && highestBid !== '0' ? getPrefillBidValue(highestBid, incrementPercent, currencyDecimal) : price,
      }));
    }
  }, [nft]);

  const onChangeFormItem = (setFieldValue?: any, name?: string) => async (inputValues: any) => {
    const { value } = inputValues;
    setFieldValue(name, value);
    if (greaterThanOrEqualTo(value, initialValues.bid)) {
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
      onSubmit({ ...data });
    }
  }, 500);

  const limitPrice = (inputObj: any) => {
    const { value } = inputObj;
    const integerPath = (value || '').split('.')[0];
    if (integerPath.length > DECIMAL_SCALE_PRICE) {
      return false;
    }
    return true;
  };

  return (
    <div className="checkout">
      <Title level={5}>{t('bid.placeBid')}</Title>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        innerRef={formikRef}
      >
        {({ values, setFieldValue }) => {
          return (
            <Form className="default-form">
              <FormItem
                name="bid"
                placeholder={t('bid.enterBidPlaceholder')}
                typeInput={TYPE_INPUT.NUMBER}
                label={t('bid.bidAmount')}
                labelClassName="input--label"
                description={t('bid.bidAmountDes', { percentage: incrementPercent })}
                thousandSeparator
                inputProps={{
                  suffix: currencyName,
                }}
                onValueChange={onChangeFormItem(setFieldValue, 'bid')}
                decimalScale={DECIMAL_SCALE_PRICE}
                isAllowed={limitPrice}
              />

              <Row gutter={[16, 16]} align="top" justify="space-between" className="bid__balance" wrap={false}>
                <Col>
                  <div>
                    {t('bid.yourBalance')}: {balance} {currencyName}
                  </div>
                </Col>
                <Col>
                  <div className="buy-now__input-section total-amount">
                    <VirtualMoneyToUsd
                      fixedDecimalScale
                      value={convertCoinToDollar(values?.bid, coinRate)}
                      rateVirtualMoney={coinRate}
                    />
                  </div>
                </Col>
              </Row>

              <ErrorMessage name="isValidBalance" component="div">
                {(msg) => <div className="error-text error-balance" dangerouslySetInnerHTML={{ __html: msg }} />}
              </ErrorMessage>
              <Space direction="vertical" size={16} className="w-100">
                {!statusApprove && (
                  <NfityButtonComponent
                    data={{
                      ...defaultButton,
                      fontSize: 16,
                    }}
                    className={cx('button-submit button-approve w-100', {
                      opacity: isLoadingApprove,
                    })}
                    disabled={!statusApprove && isLoadingApprove}
                    handleOnClick={() => onSubmitApprove(values)}
                  >
                    {isLoadingApprove && <Spin indicator={antIcon} size="small" />} {t('common.approve_currency')}
                  </NfityButtonComponent>
                )}
                {moonpayKey && <AddFundsBtn data={moonpayKey} />}

                <NfityButtonComponent
                  data={{
                    ...defaultButton,
                    fontSize: 16,
                  }}
                  type="submit"
                  className="button-submit w-100"
                  disabled={!statusApprove || isLoading || !initBalance}
                >
                  {isLoading || (!initBalance && <Spin indicator={antIcon} />)} {t('bid.placeBid')}
                </NfityButtonComponent>
              </Space>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default PlaceBid;
