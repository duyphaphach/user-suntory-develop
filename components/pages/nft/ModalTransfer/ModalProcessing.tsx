import { FC } from 'react';
import NfitifyModalComponent from 'components/Base/Modal';
import FinishModal from '../BuyNow/Finish';
import { FINISH_STATUS } from '@common//constant';

const ModalProcessing: FC<any> = ({ status, transactionHash, onClose, customText, showCustomText }: any) => {
  return (
    <NfitifyModalComponent
      visible={true}
      handleOnCancel={onClose}
      wrapClassName="header__modal buy-now__modal"
      width={545}
      destroyOnClose
      showIconClose={status !== FINISH_STATUS.PROCESSING}
    >
      <FinishModal
        status={status}
        customText={customText}
        transactionHash={transactionHash}
        showCustomText={showCustomText}
      />
    </NfitifyModalComponent>
  );
};

export default ModalProcessing;
