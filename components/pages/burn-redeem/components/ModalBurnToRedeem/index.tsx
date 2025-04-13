import NfitfyModal from '@components//Base/Modal';
import React, { useState, useEffect } from 'react';
import BurnToRedeem from './Step/BurnToRedeem';
import ApproveNft from './Step/ApproveNft';
import BurnToRedeemSuccess from './Step/BurnToRedeemSuccess';
import Processing from './Step/Processing';
import { useWeb3React } from '@web3-react/core';
import { getProvider } from 'utils/helpers';
import WalletService from 'services/accounts/WalletService';
import { useAppSelector } from '@common//customHook/store';
import { selectNftifyExchangeAddress } from 'redux/layout/selector';
import { selectBurnRedeemDetail } from 'redux/burn-redeem/selector';
import { Spin } from 'antd';
import LoadingIcon from '@components//LoadingIcon';

export const STEP = {
  BURN_TO_REDEEM: 'BURN_TO_REDEEM',
  APPROVE_NFT: 'APPROVE_NFT',
  APPROVE_NFT_PROCESSING: 'APPROVE_NFT_PROCESSING',
  REDEEM_COMPLETING: 'REDEEM_COMPLETING',
  REDEEM_PROCESSING: 'REDEEM_PROCESSING',
  REDEEM_SUCCESS: 'REDEEM_SUCCESS',
};

export const PROCESSING_STEP = [STEP.APPROVE_NFT_PROCESSING, STEP.REDEEM_COMPLETING, STEP.REDEEM_PROCESSING];

interface IProps {
  visible: boolean;
  onClose: () => void;
}

const ModalBurnToRedeem: React.FC<IProps> = ({ visible, onClose }) => {
  const { account, connector } = useWeb3React();
  const library = getProvider(connector?.provider);
  const wallet = new WalletService().getInstance();

  const [step, setStep] = useState(STEP.BURN_TO_REDEEM);
  const [data, setData] = useState<any>(null);
  const [hash, setHash] = useState('');
  const [nftRedeemed, setNftRedeemed] = useState(null);
  const [total, setTotal] = useState(1);

  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);
  const burnRedeemData = useAppSelector(selectBurnRedeemDetail);

  const isProcessing = PROCESSING_STEP?.includes(step);
  const widthModal = () => {
    switch (step) {
      case STEP.APPROVE_NFT:
        return 700;
      case STEP.BURN_TO_REDEEM:
        return 900;
      default:
        return 545;
    }
  };

  const handleClose = () => {
    if (step === STEP.APPROVE_NFT) {
      setStep(STEP.BURN_TO_REDEEM);
    } else {
      onClose();
    }
  };

  const checkApproveToken = async (nft: any) => {
    const _nft = {
      ...nft,
      collection: {
        contractAddress: nft?.contractAddress,
      },
    };

    const status = await wallet.checkApproveToken({
      currentAccount: account,
      nft: _nft,
      library,
      nftExchangeAddress: nftifyExchangeAddress,
    });

    return { ...nft, isApprove: status };
  };

  useEffect(() => {
    if (visible && step === STEP.BURN_TO_REDEEM) {
      const { burnNfts } = burnRedeemData;

      Promise.all(burnNfts?.map((nft: any) => checkApproveToken(nft))).then((list: any) =>
        setData({ ...burnRedeemData, burnNfts: list }),
      );
    }
  }, [visible, step]);

  return (
    <NfitfyModal
      visible={visible}
      handleOnCancel={handleClose}
      wrapClassName="modal-burn-to-redeem"
      width={widthModal()}
      showIconClose={!isProcessing}
    >
      <div className="burn-redeem-detail">
        {data ? (
          <>
            {step === STEP.BURN_TO_REDEEM && (
              <BurnToRedeem
                data={data}
                total={total}
                setTotal={setTotal}
                setStep={setStep}
                setHash={setHash}
                setNftRedeemed={setNftRedeemed}
              />
            )}
            {step === STEP.APPROVE_NFT && <ApproveNft data={data} setStep={setStep} />}
            {isProcessing && <Processing step={step} hash={hash} />}
            {step === STEP.REDEEM_SUCCESS && <BurnToRedeemSuccess data={nftRedeemed} />}
          </>
        ) : (
          <Spin indicator={<LoadingIcon />} className="burn-redeem-detail__loading" />
        )}
      </div>
    </NfitfyModal>
  );
};

export default ModalBurnToRedeem;
