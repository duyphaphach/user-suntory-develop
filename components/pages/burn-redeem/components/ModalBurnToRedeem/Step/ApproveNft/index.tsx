import { Row, Typography } from 'antd';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import approveNftColumns from './columns';
import NfityButtonComponent from '@components//Base/Button';
import { defaultButton } from '@common//constant/buttonConfig';
import TableComponent from '@components//Table';
import WalletService from 'services/accounts/WalletService';
import { getProvider } from 'utils/helpers';
import { useWeb3React } from '@web3-react/core';
import { useAppSelector } from '@common//customHook/store';
import { selectNftifyExchangeAddress } from 'redux/layout/selector';
import { selectBCData } from 'redux/preference/selector';
import { STEP } from '../..';

const { Title } = Typography;

interface IProps {
  data: any;
  setStep: (step: any) => void;
}

const ApproveNft: React.FC<IProps> = ({ data, setStep }) => {
  const { t } = useTranslation();
  const { account, chainId, connector } = useWeb3React();
  const wallet = new WalletService().getInstance();
  const library = getProvider(connector?.provider);

  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);
  const bcData = useAppSelector(selectBCData);

  const { burnNftsCollections } = data;
  const [collection, setCollection] = useState([]);
  const isApproveAllCollection = collection && collection?.every((e: any) => e?.isApprove);

  const getApproveStatus = async (collection: any) => {
    const nft = {
      type: collection?.type,
      collection,
    };

    const status = await wallet.checkApproveToken({
      currentAccount: account,
      nft,
      library,
      nftExchangeAddress: nftifyExchangeAddress,
    });

    return { ...collection, isApprove: status };
  };

  const callbackCheckApprove = async (collection: any) => {
    const { isApprove } = await getApproveStatus(collection);

    if (isApprove) {
      setStep(STEP.APPROVE_NFT);
      return;
    }

    setTimeout(async () => {
      await callbackCheckApprove(collection);
    }, 800);
  };

  const onApproveNft = async (collection: any) => {
    setStep(STEP.APPROVE_NFT_PROCESSING);

    const nft = {
      type: collection?.type,
      collection,
    };

    await wallet.approveToken({
      nft,
      currentAccount: account,
      library,
      nftExchangeAddress: nftifyExchangeAddress,
      callbackSuccess: () => {
        callbackCheckApprove(collection);
      },
      callbackError: (err: any) => {
        setStep(STEP.APPROVE_NFT);
        console.log('debug-e', err);
      },
      bcData,
      chainId,
    });
  };

  useEffect(() => {
    Promise.all(burnNftsCollections?.map((collection: any) => getApproveStatus(collection))).then((list: any) =>
      setCollection(list),
    );
  }, []);

  return (
    <>
      <Title level={5} className="mb-0">
        {t('redeem.approveNft')}
      </Title>
      <div className="description">{t('redeem.approveNftNote')}</div>
      <TableComponent
        dataSource={collection}
        columns={approveNftColumns(t, onApproveNft) as any}
        pagination={false}
        scroll={{ y: '400px' }}
        className="table-approve-nfts"
      />
      <Row justify="center">
        <NfityButtonComponent
          data={{ ...defaultButton, minWidth: '400px' }}
          disabled={!isApproveAllCollection}
          handleOnClick={() => setStep(STEP.BURN_TO_REDEEM)}
        >
          {t('redeem.continue')}
        </NfityButtonComponent>
      </Row>
    </>
  );
};

export default ApproveNft;
