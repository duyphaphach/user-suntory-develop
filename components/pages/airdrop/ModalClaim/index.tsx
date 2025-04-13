import { useMemo, useState } from 'react';
import NfitifyModalComponent from 'components/Base/Modal';
import FinishModal from '../../nft/BuyNow/Finish';
import ClaimForm from './ClaimForm';
import ClaimSign from './ClaimSign';
import ClaimSuccess from './ClaimSuccess';
import { buyNftByBuyerAPI, createBuyNftByBuyerAPI } from 'services/NFT';
import { decryptKey } from 'utils/biconomy';
import WalletService from 'services/accounts/WalletService';
import { useWeb3React } from '@web3-react/core';
import { useAppSelector } from '@common//customHook/store';
import { selectBicoMetaAddress, selectNftifyExchangeAddress } from 'redux/layout/selector';
import { selectBCData } from 'redux/preference/selector';
import { selectAirdropDetail, selectAOShippingInfo } from 'redux/airdrop/selector';
import { PURCHASE_TYPE } from '@common//constant/box';
import { SOCKET_EVENT } from '@common//constant';
import { useSocket } from '@common//customHook';
import { getListRevealedApi } from 'services/box';
import { getShippingInfo } from 'utils';
import { getProvider } from 'utils/helpers';

const CLAIM_STEP = {
  START: 'START',
  SIGN: 'SIGN',
  PROCESSING: 'PROCESSING',
  SUCCESS: 'SUCCESS',
};

interface ModalClaimProps {
  visible: boolean;
  onClose: any;
  isShowModalShipping: boolean;
}

const ModalClaim = ({ visible, onClose, isShowModalShipping }: ModalClaimProps) => {
  const { connector, account, chainId } = useWeb3React();
  const library = getProvider(connector?.provider);
  const nftExchangeAddress = useAppSelector(selectNftifyExchangeAddress);
  const bcData = useAppSelector(selectBCData);
  const bicoMetaAddress = useAppSelector(selectBicoMetaAddress);

  const [hash, setHash] = useState('');
  const [claimStep, setClaimStep] = useState(CLAIM_STEP.START);
  const [dataSigned, setDataSigned] = useState<any>([]);
  const [currentInternalId, setCurrentInternalId] = useState('');

  const [listNft, setListNft] = useState<any>([]);

  const airdropData = useAppSelector(selectAirdropDetail);

  const { _id } = airdropData || {};

  const shippingData = useAppSelector(selectAOShippingInfo);

  const shippingInfo = getShippingInfo(isShowModalShipping, shippingData);

  const handleOnCancel = () => {
    onClose();
    setClaimStep(CLAIM_STEP.START);
    setListNft([]);
  };

  const modalWitdh = useMemo(() => {
    if (listNft && claimStep === CLAIM_STEP.SUCCESS && listNft.length > 1) {
      return 928;
    }
    return 545;
  }, [listNft, claimStep]);

  const onClaim = async ({ quantity }: any) => {
    try {
      const data = {
        sellOrderId: _id,
        tokenID: '',
        amount: quantity,
        salt: 0,
        saleOrderSalt: 0,
        reciever: account,
        contractAddress: '',
        type: 0,
        chainId: chainId,
        exchangeRate: 0,
        shippingInfo,
        paymentType: 0,
        purchaseType: PURCHASE_TYPE.AIRDROP,
      };

      const res = await createBuyNftByBuyerAPI(data);
      if (res?.meta?.code === 0) {
        setClaimStep(CLAIM_STEP.SIGN);
        const data = res?.data || {};
        const { metadata, _id: internalTxId, nfts } = data || {};
        const { dataSignAirdropEncrypt, signPurchaseAdmin: airdropClaimSignature, walletAdmin } = metadata || {};
        const dataSign = JSON.parse(decryptKey(dataSignAirdropEncrypt));

        setDataSigned({ ...dataSign, nfts });

        const dataClaim = {
          ...dataSign,
          internalTxId,
          walletAdmin,
          airdropClaimSignature,
          total: quantity,
        };

        const callbackProcessing = async (txId: any) => {
          setHash(txId);
          setCurrentInternalId(internalTxId);
          setClaimStep(CLAIM_STEP.PROCESSING);
          try {
            await buyNftByBuyerAPI({ _id: internalTxId, txId });
          } catch (e) {
            console.log('e :>> ', e);
          }
        };

        const callbackSuccess = () => {};

        const callbackError = (e?: any) => {
          console.log('e', e);
          setClaimStep(CLAIM_STEP.START);
        };

        const wallet = new WalletService().getInstance();
        wallet.claimAirdrop({
          creator: account,
          library,
          nftExchangeAddress,
          airdropData: dataClaim,
          callbackProcessing: (txId: string) => callbackProcessing(txId),
          callbackSuccess,
          callbackError,
          bcData,
          bicoMetaAddress,
          chainId,
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  const claimStart = (values: any) => {
    onClaim(values);
  };

  const getListClaimed = async () => {
    const { amounts, tokenIds, nfts } = dataSigned || {};
    try {
      const listHexToken = tokenIds.map((keys3: any) => {
        const nft = nfts.find((data: any) => data.keys3 === keys3);
        return {
          tokenId: nft.tokenId,
          contractAddress: nft.contractAddress,
        };
      });

      const res = await getListRevealedApi({ listToken: listHexToken });
      if (res?.meta?.code === 0) {
        const data: Array<any> = [];
        res?.data?.records.forEach((record: any) => {
          const keyS3 = record.keys3;
          const index = tokenIds.indexOf(keyS3);
          data.push(...Array(amounts[index]).fill(record));
        });
        setListNft(data);
        setClaimStep(CLAIM_STEP.SUCCESS);
      }
    } catch (e) {
      handleOnCancel();
    }
  };

  useSocket({
    event: [SOCKET_EVENT.CLAIM_AO],
    handleEvent: (data: any) => {
      const { saleOrderId, receiver, internalTxId } = data;
      if (
        receiver?.toLowerCase() === account?.toLowerCase() &&
        claimStep === CLAIM_STEP.PROCESSING &&
        saleOrderId === _id &&
        internalTxId === currentInternalId
      ) {
        getListClaimed();
      }
    },
    dependences: [_id, account, claimStep, currentInternalId],
  });

  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={handleOnCancel}
      wrapClassName={'header__modal buy-now__modal'}
      width={modalWitdh}
      showIconClose={[CLAIM_STEP.START, CLAIM_STEP.SUCCESS].includes(claimStep)}
      destroyOnClose
    >
      {claimStep === CLAIM_STEP.START && <ClaimForm onSubmit={claimStart} />}
      {claimStep === CLAIM_STEP.SIGN && <ClaimSign />}
      {claimStep === CLAIM_STEP.PROCESSING && <FinishModal isProcessingClaim transactionHash={hash} />}
      {claimStep === CLAIM_STEP.SUCCESS && <ClaimSuccess data={listNft} />}
    </NfitifyModalComponent>
  );
};
export default ModalClaim;
