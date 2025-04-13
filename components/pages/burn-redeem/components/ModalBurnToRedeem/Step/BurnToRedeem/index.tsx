import React, { useMemo } from 'react';
import { Button, Col, Row, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { Form, Formik } from 'formik';
import _isEmpty from 'lodash/isEmpty';
import cx from 'classnames';

import IconSuccess from 'public/svg/icon_success.svg';
import IconFail from 'public/svg/icon_faid.svg';
import IncreaseIcon from 'public/svg/plus-icon.svg';
import DecreaseIcon from 'public/svg/subtract-icon.svg';
import ArrowRight from 'public/svg/arrow_righr';

import FormItem, { TYPE_INPUT } from '@components//FormItem';
import NfityButtonComponent from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import Link from 'next/link';
import { WEB_URL } from '@common//constant/url';
import { useWeb3React } from '@web3-react/core';
import { getProvider } from 'utils/helpers';
import WalletService from 'services/accounts/WalletService';
import { useAppSelector } from '@common//customHook/store';
import { selectNftifyExchangeAddress } from 'redux/layout/selector';
import { STEP } from '../..';
import { PURCHASE_TYPE } from '@common//constant/box';
import { buyNftByBuyerAPI, createBuyNftByBuyerAPI } from 'services/NFT';
import { decryptKey } from 'utils/biconomy';
import showMessage from '@components//Message';
import { TYPE_OF_ANT_DESIGN } from '@common//constant';
import { checkIsRejectedByUser } from 'utils';

const { Title } = Typography;

interface IProps {
  data: any;
  total: any;
  setTotal: (total: any) => void;
  setStep: (step: string) => void;
  setHash: (hash: string) => void;
  setNftRedeemed: (nft: any) => void;
}

const BurnToRedeem: React.FC<IProps> = ({ data, total, setTotal, setStep, setHash, setNftRedeemed }) => {
  const { t } = useTranslation();
  const { account, connector, chainId } = useWeb3React();
  const library = getProvider(connector?.provider);
  const wallet = new WalletService().getInstance();
  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);

  const { burnNfts, redeemNfts, totalClaimed, totalQuantity } = data || {};
  const MINIMUM_VALUE = 1;
  const MAXIMUM_VALUE = totalQuantity - totalClaimed;

  const checkEnoughNftRedeem = (burnNft: any) => {
    const { availableOfCopies, numberOfOwned: totalNftPurchased, quantity } = burnNft;

    const isEnoughCopies = total * quantity <= availableOfCopies;
    const isEnoughNft = total * quantity <= totalNftPurchased;

    return isEnoughCopies && isEnoughNft;
  };

  const burnData = useMemo(
    () =>
      burnNfts?.map((nft: any) => ({
        ...nft,
        isEnoughNftRedeem: checkEnoughNftRedeem(nft),
      })),
    [total],
  );

  const isApproveAllCollection = !_isEmpty(burnNfts) && burnNfts?.every((nft: any) => nft?.isApprove);
  const isEnoughAllNftRedeem = burnData?.every((nft: any) => nft?.isEnoughNftRedeem);

  const handleJustifyVal = (values: any, setFieldValue: any, isIncrease?: boolean) => () => {
    const preVal = Number(values.total);
    const justifyVal = isIncrease ? 1 : -1;

    if ((isIncrease && preVal >= MAXIMUM_VALUE) || (!isIncrease && preVal <= MINIMUM_VALUE)) {
      return;
    }
    setFieldValue('total', preVal + justifyVal);
    setTotal(preVal + justifyVal);
  };

  const onBurnToRedeem = async (quantity: any) => {
    try {
      const _data = {
        sellOrderId: data?._id,
        tokenID: '',
        amount: quantity,
        salt: 0,
        saleOrderSalt: 0,
        reciever: account,
        contractAddress: '',
        type: 0,
        chainId: chainId,
        exchangeRate: 0,
        paymentType: 0,
        purchaseType: PURCHASE_TYPE.BURN_REDEEM,
      };

      const res = await createBuyNftByBuyerAPI(_data);
      if (res?.meta?.code === 0) {
        setStep(STEP.REDEEM_COMPLETING);
        const dataBuyer = res?.data || {};
        const { metadata, _id: internalTxId } = dataBuyer || {};
        const { dataSignBurnRedeemEncrypt } = metadata || {};

        const dataRedeemSign = JSON.parse(decryptKey(dataSignBurnRedeemEncrypt));

        const callbackProcessing = async (txId: any) => {
          setHash(txId);
          setStep(STEP.REDEEM_PROCESSING);
          try {
            await buyNftByBuyerAPI({ _id: internalTxId, txId });
          } catch (e) {
            console.log('e :>> ', e);
          }
        };

        const callbackSuccess = () => {
          setNftRedeemed({ ...redeemNfts, totalRedeemed: total * redeemNfts?.quantity });
          setStep(STEP.REDEEM_SUCCESS);
        };

        const callbackError = (e: any) => {
          console.log('debug-redeem-error', e);
          const isRejectByUser = checkIsRejectedByUser(e);
          if (!isRejectByUser) {
            showMessage(TYPE_OF_ANT_DESIGN.ERROR, e?.data?.message);
          }
          setStep(STEP.BURN_TO_REDEEM);
        };

        await wallet.burnToRedeem({
          currentAccount: account,
          library: library,
          nftifyExchangeAddress,
          dataRedeemSign,
          callbackProcessing,
          callbackSuccess,
          callbackError,
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  const onSubmit = (values: any) => {
    const { total: redeemQuantity } = values;

    if (isApproveAllCollection) {
      onBurnToRedeem(redeemQuantity);
    } else {
      setStep(STEP.APPROVE_NFT);
    }
  };

  return (
    <>
      <Title level={5}>{t('redeem.burnToRedeem')}</Title>
      <Formik onSubmit={onSubmit} initialValues={{ total: total }}>
        {({ setFieldValue, values }) => (
          <Form className="default-form">
            <Row gutter={20} className="burn-to-redeem">
              <Col span={11}>
                <div className="redeem-label">{t('redeem.burnNfts')}</div>
                <div className="redeem-label--note">{t('redeem.burnNftsNote')}</div>
                <div className="redeem-section">
                  <div className={cx('burn-nfts', { 'burn-nfts--scrollbars': burnNfts?.length > 5 })}>
                    {burnData?.map((nft: any, index: number) => (
                      <div className="nft-item" key={index}>
                        <img
                          src={nft?.isEnoughNftRedeem ? IconSuccess : IconFail}
                          alt="icon-label"
                          className="nft-item__label-icon"
                        />
                        <Link href={`${WEB_URL.NFT}/${nft?.urlCode}`}>
                          <a target="_blank">
                            <img src={nft?.imageUrl} alt="" className="nft-item__img" />
                          </a>
                        </Link>
                        <div className="nft-item__name">
                          <Link href={`${WEB_URL.NFT}/${nft?.urlCode}`}>
                            <a target="_blank">
                              <span className="nft-item__name--ellipsis">{nft?.name}</span>
                            </a>
                          </Link>
                          <span>{`x${total * nft?.quantity}`}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Col>
              <Col span={2} className="flex-center">
                <ArrowRight className="icon-arrow" />
              </Col>
              <Col span={11}>
                <div className="redeem-label">{t('redeem.redeemNft')}</div>
                <div className="redeem-label--note">{t('redeem.redeemNftNote')}</div>
                <div className="redeem-section p-18">
                  <Link href={`${WEB_URL.NFT}/${redeemNfts?.urlCode}`}>
                    <a target="_blank">
                      <img src={redeemNfts?.imageUrl} alt="redeem-nft" className="redeem-nft" />
                    </a>
                  </Link>

                  <div className="redeem-nft__name">
                    <Link href={`${WEB_URL.NFT}/${redeemNfts?.urlCode}`}>
                      <a target="_blank">
                        <span className="redeem-nft__name--ellipsis">{redeemNfts?.name}</span>
                      </a>
                    </Link>
                    <span>{`x${total * redeemNfts?.quantity}`}</span>
                  </div>
                </div>
              </Col>
            </Row>
            <Row justify="center" gutter={12} className="burn-redeem-detail__input" wrap={false}>
              <Col span={6}>
                <div className="label">{t('redeem.titleRedeemQuantity')}</div>
              </Col>
              <Col span={2}>
                <Button type="ghost" onClick={handleJustifyVal(values, setFieldValue)}>
                  <img src={DecreaseIcon} alt="-" />
                </Button>
              </Col>
              <Col span={8}>
                <FormItem name="total" disabled typeInput={TYPE_INPUT.NUMBER} decimalScale={0} thousandSeparator />
              </Col>
              <Col span={2}>
                <Button type="ghost" onClick={handleJustifyVal(values, setFieldValue, true)}>
                  <img src={IncreaseIcon} alt="+" />
                </Button>
              </Col>
              <Col span={6}></Col>
            </Row>
            <Row justify="center">
              <NfityButtonComponent
                data={{ ...defaultButton, minWidth: '400px' }}
                type="submit"
                disabled={!isEnoughAllNftRedeem}
              >
                {isApproveAllCollection ? t('redeem.burnToRedeem') : t('redeem.approveNft')}
              </NfityButtonComponent>
            </Row>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default BurnToRedeem;
