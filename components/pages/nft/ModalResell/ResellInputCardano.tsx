import { Col, Row, Tooltip } from 'antd';
import { Form } from 'formik';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import FormItem, { TYPE_INPUT } from '@components//FormItem';
import { DECIMAL_SCALE_PRICE, MAX_LENGTH_PRICE, MAX_LENGTH_TOTAL_COPIES } from '@common//constant';
import { useAppSelector } from '@common//customHook/store';
import {
  selectCoinRate,
  selectListCoinOfStore,
  selectServiceFee,
  selectListCoinOfStoreActive,
} from 'redux/coin/selector';
import { selectStoreNetworkInfo } from 'redux/config/selector';
import { selectChainId } from 'redux/preference/selector';
import { getLinkImgUrl } from 'utils';
import NumberFormat from '@components//NumberFormat';
import { convertVirtualMoneyToDollar } from 'utils/bigNumber';
import LaunchIcon from 'public/svg/launch_icon.svg';
import HelpIcon from 'public/svg/help_icon';
import NfityButtonComponent from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import { isNativeToken } from 'utils/helpers';
import VirtualMoneyToUsd from '@components//VirtualMoneyToUsd';
import { useEffect } from 'react';
import BigNumber from 'bignumber.js';
import { getFeePriceCardano } from 'utils/cardano';
import { TOKEN_ADA_DECIMAL } from '@common//constant/cardano';

const ResellInputCardano = ({
  values,
  setFieldValue,
  royaltyFee,
  statusApprove,
  onApproveToken,
  maxQuantity,
  storeFee,
  isNftCreateByArtist,
  isImportedNft,
}: {
  values: any;
  setFieldValue: any;
  royaltyFee: any;
  statusApprove?: boolean;
  onApproveToken: any;
  nft: any;
  maxQuantity: any;
  storeFee: any;
  isNftCreateByArtist: any;
  isImportedNft: boolean;
}) => {
  const { t } = useTranslation('common');
  const listCoinOfStore = useAppSelector(selectListCoinOfStore);
  const storeNetworkInfo = useAppSelector(selectStoreNetworkInfo);
  const cryptoUnitValue = values?.cryptoUnit;
  const rateVirtualMoney = useAppSelector(selectCoinRate(cryptoUnitValue));
  const serviceFee: any = useAppSelector(selectServiceFee(cryptoUnitValue));
  const storeNetwork = useAppSelector(selectChainId);

  const price = values?.price || 0;

  let totalServiceFee = serviceFee;
  if (isNftCreateByArtist && !isImportedNft) {
    totalServiceFee = parseFloat(serviceFee) + parseFloat(storeFee || 0);
  }

  const instancePriceUSD = convertVirtualMoneyToDollar(price, rateVirtualMoney);
  const listCoinOfStoreShow = useAppSelector(selectListCoinOfStoreActive);
  const currentCoinData = listCoinOfStore.find((item: any) => item.value === cryptoUnitValue);
  const coinDecimal = currentCoinData?.decimal;

  const enableFiat = currentCoinData?.fiatPayment;

  const priceInContract = new BigNumber(price.toString()).multipliedBy(10 ** coinDecimal).toString();
  const serviceFeePriceCardano = getFeePriceCardano(priceInContract, totalServiceFee, true, coinDecimal);
  const royalitesPriceCardano = getFeePriceCardano(priceInContract, royaltyFee, true, coinDecimal);
  const receiveVirtualMoney = new BigNumber(price)
    .minus(new BigNumber(serviceFeePriceCardano))
    .minus(new BigNumber(royalitesPriceCardano))
    .toString();
  const receiveUSD = convertVirtualMoneyToDollar(receiveVirtualMoney || 0, rateVirtualMoney);

  useEffect(() => {
    if (!enableFiat) {
      setFieldValue('fiatPayment', false);
    }
  }, [enableFiat]);

  const networkUrl = storeNetworkInfo?.url || '';

  const limitPrice = (inputObj: any) => {
    const { value } = inputObj;
    const integerPath = (value || '').split('.')[0];
    if (integerPath.length > MAX_LENGTH_PRICE) {
      return false;
    }
    return true;
  };

  const renderOptionCryptoUnit = (item: any) => {
    const isCurrentNativeToken = isNativeToken(item?.tokenId);
    return (
      <Row className="resell-form__crypto-unit" align="middle" justify="space-between">
        <Row align="middle" wrap={false}>
          <img className="resell-form__crypto-unit--icon" src={getLinkImgUrl(item?.iconUrl, '')} />
          <span className="resell-form__crypto-unit--name">{item.name}</span>
        </Row>
        {!isCurrentNativeToken && (
          <Link href={`${networkUrl}/token/${item?.tokenId || ''}`}>
            <a
              target="_blank"
              rel="noreferrer"
              className="hide-after-select resell-form__crypto-unit--link"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <img src={LaunchIcon} />
            </a>
          </Link>
        )}
      </Row>
    );
  };

  return (
    <Form className="default-form resell-form">
      <FormItem
        name="quantity"
        label={t('resell.onSaleQuantityLabel')}
        placeholder={t('resell.onSaleQuantityPlaceholder')}
        required
        description={t('resell.onSaleQuantityDesc')}
        typeInput={TYPE_INPUT.NUMBER}
        thousandSeparator
        maxLength={MAX_LENGTH_TOTAL_COPIES}
        decimalScale={0}
        disabled
      />
      <Row style={{ marginTop: '20px' }} gutter={8} justify="space-between" align="top">
        <Col span={13}>
          <FormItem
            name="price"
            label={t('resell.instancePriceLabel')}
            placeholder={t('resellCardano.instancePricePlaceholder')}
            required
            description={t('resell.instancePriceDesc')}
            labelClassName="resell-form__instant-price"
            typeInput={TYPE_INPUT.NUMBER}
            thousandSeparator
            isAllowed={limitPrice}
            decimalScale={TOKEN_ADA_DECIMAL}
          />
        </Col>
        <Col span={11}>
          <FormItem
            name="cryptoUnit"
            label="Hidden"
            labelClassName="invisible"
            description="Hidden"
            options={listCoinOfStoreShow}
            values={values?.cryptoUnit}
            dropdownClassName="default-form__dropdown resell-form__dropdown"
            className="default-form__select resell-form__select"
            typeInput={TYPE_INPUT.SELECT}
            optionRender={renderOptionCryptoUnit}
          />
        </Col>
      </Row>
      <div className="resell-form__price mt-1 text-right">
        <VirtualMoneyToUsd rateVirtualMoney={rateVirtualMoney} value={instancePriceUSD} fixedDecimalScale />
      </div>
      <Row align="middle" justify="space-between" className="resell-form__info-row form-item__label">
        <Col>
          {t('resell.royaltyLabel')}
          <Tooltip overlayClassName="tooltip-detail resell-tooltip" trigger="click" title={t('resell.royaltyDesc')}>
            <span className="form-item__label__help-icon">
              <HelpIcon />
            </span>
          </Tooltip>
        </Col>
        <Col className="fw-400">
          <NumberFormat
            thousandSeparator
            value={royalitesPriceCardano}
            displayType="text"
            suffix={' ADA'}
            isNumericString
            decimalScale={2}
          />
        </Col>
      </Row>
      <Row justify="space-between">
        <div className="resell-form__price">{t('resellCardano.minFee')}</div>
        <div className="resell-form__price text-right">{royaltyFee}%</div>
      </Row>
      <Row align="middle" justify="space-between" className="resell-form__info-row form-item__label">
        <Col>
          {t('resell.serviceFeeLabel')}
          <Tooltip overlayClassName="tooltip-detail resell-tooltip" trigger="click" title={t('resell.serviceFeeDesc')}>
            <span className="form-item__label__help-icon">
              <HelpIcon />
            </span>
          </Tooltip>
        </Col>
        <Col className="fw-400">
          <NumberFormat
            thousandSeparator
            value={serviceFeePriceCardano}
            displayType="text"
            suffix={' ADA'}
            isNumericString
            decimalScale={2}
          />
        </Col>
      </Row>
      <Row justify="space-between">
        <div className="sell-order-create__form__price">{t('resellCardano.minFee')}</div>
        <div className="sell-order-create__form__price text-right">{totalServiceFee}%</div>
      </Row>
      <Row align="middle" justify="space-between" className="resell-form__info-row form-item__label">
        <Col>
          {t('resell.youWillReceiveLabel')}
          <Tooltip
            overlayClassName="tooltip-detail resell-tooltip"
            trigger="click"
            title={t('resell.youWillReceiveDesc')}
          >
            <span className="form-item__label__help-icon">
              <HelpIcon />
            </span>
          </Tooltip>
        </Col>
        <Col className="fw-400">
          <NumberFormat
            thousandSeparator
            value={receiveVirtualMoney}
            displayType="text"
            suffix={` ${currentCoinData?.name}`}
            decimalScale={DECIMAL_SCALE_PRICE}
          />
        </Col>
      </Row>
      <Row justify="end" className="resell-form__price">
        <VirtualMoneyToUsd rateVirtualMoney={rateVirtualMoney} value={receiveUSD} fixedDecimalScale />
      </Row>
      <NfityButtonComponent
        data={{
          ...defaultButton,
          fontSize: 16,
          minHeight: '48px',
        }}
        type="submit"
        className="resell-form__btn-submit"
      >
        {t('resell.putOnSale')}
      </NfityButtonComponent>
    </Form>
  );
};

export default ResellInputCardano;
