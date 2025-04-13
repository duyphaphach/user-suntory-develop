import { CHAIN_TYPE_ERC, SOCKET_EVENT } from '@common//constant';
import { useSocket } from '@common//customHook';
import { useStatusCheckApproveToken } from '@common//customHook/resell';
import { useAppSelector } from '@common//customHook/store';
import NfitifyModalComponent from '@components//Base/Modal';
import LoadingIcon from '@components//LoadingIcon';
import NoData from '@components//NoData';
import ModalApproveToken from '@components//pages/nft/ModalResell/ModalApproveToken';
import SearchPanel from '@components//SearchPanel';
import { useWeb3React } from '@web3-react/core';
import { Spin, Typography } from 'antd';
import { isEmpty } from 'lodash';
import { useTranslation } from 'next-i18next';
import RevealBoxImage from 'public/images/reveal-box.gif';
import { useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroller';
import { selectListMyBox } from 'redux/box/selector';
import { selectAuthenToken } from 'redux/home/selector';
import { selectBicoMetaAddress, selectNftifyExchangeAddress } from 'redux/layout/selector';
import { selectBCData, selectStoreDomain } from 'redux/preference/selector';
import { BoxDataProps } from 'services/accounts/type';
import WalletService from 'services/accounts/WalletService';
import { getListRevealedApi, openBoxApi, updateBoxStatusApi } from 'services/box';
import { add0x, convertDecToHex } from 'utils';
import { decryptKey } from 'utils/biconomy';
import { logDataDev } from 'utils/logs';
import MyNftCard from '../MyNftCard';
import { searchPaging, useMyBox } from '../nftDetail/useMyNftData';
import ModalConfirmRevealBox from './ModalConfirmRevealBox';
import cx from 'classnames';
import { getProvider } from 'utils/helpers';

const { Title } = Typography;

const REVEAL_STEP = {
  START: 'START',
  REVEALING: 'REVEALING',
  SUCCESS: 'SUCCESS',
  APPROVE: 'APPROVE',
};

const MyBoxTab = () => {
  const { t } = useTranslation('common');
  const { connector, account, chainId } = useWeb3React();
  const library = getProvider(connector?.provider);
  const [hasMore, setHasMore] = useState(false);
  const [listMyBox, setListMyBox] = useState<any>([]);
  const [condition, setCondition] = useState({});
  const [revealStep, setRevealStep] = useState<any>(null);
  const [selectedBox, setSelectedBox] = useState<any>();
  const host = useAppSelector(selectStoreDomain);
  const [listRevealed, setListRevealed] = useState<any>([]);
  const [listNft, setListNft] = useState<any>([]);
  const nftifyExchangeAddress = useAppSelector(selectNftifyExchangeAddress);
  const bcData = useAppSelector(selectBCData);
  const bicoMetaAddress = useAppSelector(selectBicoMetaAddress);

  const checkApproveData = selectedBox
    ? {
        type: CHAIN_TYPE_ERC.ERC_1155.VALUE,
        collection: {
          contractAddress: selectedBox.contractAddress,
        },
      }
    : null;

  const { statusApproveToken, setStatusApproveToken } = useStatusCheckApproveToken({
    nft: checkApproveData,
    library,
    account,
    nftifyExchangeAddress,
    chainId,
    initStatus: null,
    noCheckResellData: true,
  });

  const handleApproveSuccess = () => {
    setStatusApproveToken(true);
    setRevealStep(REVEAL_STEP.START);
  };

  const handleApproveError = (e: any) => {
    console.log('e', e);
    setStatusApproveToken(false);
    setRevealStep(REVEAL_STEP.START);
  };

  const handleApprove = () => {
    setRevealStep(REVEAL_STEP.APPROVE);
    const wallet = new WalletService().getInstance();
    wallet.approveToken({
      nft: checkApproveData,
      currentAccount: account,
      library,
      nftExchangeAddress: nftifyExchangeAddress,
      callbackSuccess: handleApproveSuccess,
      callbackError: handleApproveError,
      bcData,
      chainId,
    });
  };

  const timeout = useRef<any>(null);

  const { data: records, total, searchLimit } = useAppSelector(selectListMyBox) || {};

  const token = useAppSelector(selectAuthenToken);
  const nftExchangeAddress = useAppSelector(selectNftifyExchangeAddress);

  const { onFetchMyBox } = useMyBox(account, token, condition);

  const onSubmit = (fieldName: any) => (value: any) => {
    const field = { [fieldName]: value };

    setCondition((prevCondition) => {
      const newCondition = {
        ...prevCondition,
        ...field,
      };

      onFetchMyBox({ ...newCondition, searchLimit: searchPaging.limit });

      return newCondition;
    });
  };

  const loadMore = () => {
    if (searchLimit < total) {
      setHasMore(false);

      timeout.current = setTimeout(() => {
        onFetchMyBox({ ...condition, searchLimit: searchLimit + searchPaging.limit });
      }, 1000);
    } else {
      clearTimeout(timeout.current);
    }
  };

  useEffect(() => {
    if (!hasMore) {
      setHasMore(true);
    }
    setListMyBox(records || []);
  }, [records]);

  const onCloseModal = () => {
    setRevealStep(null);
    setListNft([]);
  };

  const startRevealBox = (data: any) => {
    setSelectedBox(data);
    setRevealStep(REVEAL_STEP.START);
  };

  const callbackProcessing = async (txId: any, tokenIds: any) => {
    try {
      await updateBoxStatusApi({ boxId: selectedBox.boxId, tokenIds, txId });
    } catch (e) {
      console.log('e :>> ', e);
    }
  };

  const callbackSuccess = () => {};
  const callbackError = (e?: any) => {
    console.log('e', e);
    setRevealStep(REVEAL_STEP.START);
  };

  const getOpenBoxData = async (data: any) => {
    try {
      const res = await openBoxApi(data);
      if (res?.meta?.code === 0) {
        const { dataEncrypt } = res.data;
        const decryptData = JSON.parse(decryptKey(dataEncrypt));
        const { recieverInfo, signature, walletAdmin } = decryptData;
        setListRevealed(recieverInfo);
        logDataDev('recieverInfo', recieverInfo);
        const tokenIds = recieverInfo.map((item: any) => item.tokenId);
        const boxData: BoxDataProps = {
          tokenIdOfBox: add0x(selectedBox.tokenId),
          adminSigner: walletAdmin,
          collectionAddress: selectedBox.contractAddress,
          listNftSignature: recieverInfo.map((item: any) => item.signatureBuy),
          openBoxSignature: signature,
          tokenIds: tokenIds.map((item: any) => add0x(item)),
          collectionAddOfNft: recieverInfo.map((item: any) => item.collectionAddress),
        };

        const wallet = new WalletService().getInstance();
        wallet.openBox({
          creator: account,
          library,
          nftExchangeAddress,
          boxData,
          internalTxId: add0x(selectedBox.tokenId),
          callbackProcessing: (txId: string) => callbackProcessing(txId, tokenIds),
          callbackSuccess,
          callbackError,
          bcData,
          bicoMetaAddress,
          chainId,
        });
      } else {
        setRevealStep(REVEAL_STEP.START);
      }
    } catch (e) {
      console.log('e :>> ', e);
      setRevealStep(REVEAL_STEP.START);
    }
  };

  const startRevealing = ({ total }: any) => {
    const { boxId, urlCode } = selectedBox;
    setRevealStep(REVEAL_STEP.REVEALING);
    const data = {
      boxId,
      urlCode,
      host,
      amount: Number(total),
    };
    getOpenBoxData(data);
  };

  const getRevealedNft = async (data: any) => {
    const listToken = data.map(({ collectionAddress, tokenId }: any) => ({
      tokenId,
      contractAddress: collectionAddress,
    }));
    try {
      const res = await getListRevealedApi({ listToken });
      if (res?.meta?.code === 0) {
        setListNft(res?.data?.records);
        setRevealStep(REVEAL_STEP.SUCCESS);
      }
    } catch (e) {
      setListNft([]);
      onCloseModal();
    }
  };

  useSocket({
    event: [SOCKET_EVENT.OPEN_BOX],
    handleEvent: (data: any) => {
      const { boxId, reciever: receiver, tokenId } = data;
      if (
        (listMyBox || []).map((item: any) => item.boxId).includes(boxId) &&
        receiver?.toLowerCase() === account?.toLowerCase()
      ) {
        onFetchMyBox({ ...condition, searchLimit });
        if (
          revealStep === REVEAL_STEP.REVEALING &&
          boxId === selectedBox?.boxId &&
          listRevealed.map((item: any) => item.tokenId).includes(convertDecToHex(tokenId))
        ) {
          getRevealedNft(listRevealed);
        }
      }
    },
    dependences: [selectedBox?.boxId, revealStep, account, condition, searchLimit, listRevealed],
  });

  return (
    <div className="my-nft">
      <SearchPanel
        className="my-nft__filter"
        onSearch={onSubmit('name')}
        searchOnly
        searchPlaceholder={t('box.searchBoxPlaceholder')}
        noReset
      />

      <InfiniteScroll pageStart={0} loadMore={loadMore} hasMore={hasMore} threshold={50}>
        {isEmpty(listMyBox) ? (
          <NoData type="no-item" minHeight={'500px'} />
        ) : (
          <div className="list">
            {listMyBox.map((item: any, index: number) => {
              const { nftName, ownerNumberNft } = item;
              return (
                <MyNftCard
                  item={{
                    ...item,
                    name: nftName,
                    total: ownerNumberNft,
                  }}
                  key={index}
                  type="box"
                  handleClickBox={() => startRevealBox(item)}
                />
              );
            })}
          </div>
        )}
      </InfiniteScroll>

      {!hasMore && <Spin size="large" indicator={<LoadingIcon />} />}

      {revealStep === REVEAL_STEP.START && (
        <ModalConfirmRevealBox
          visible
          onClose={onCloseModal}
          onConfirm={startRevealing}
          data={selectedBox}
          statusApproveToken={statusApproveToken}
          handleApprove={handleApprove}
        />
      )}
      {revealStep === REVEAL_STEP.REVEALING && (
        <NfitifyModalComponent
          visible
          wrapClassName="header__modal confirm-modal modal-revealing"
          width={545}
          destroyOnClose
          showIconClose={false}
        >
          <Title className="title">{t('box.revealing')}</Title>
          <div className="confirm-modal__content">
            <img src={RevealBoxImage} alt="Box" className="modal-revealed__img-revealing" />
          </div>
        </NfitifyModalComponent>
      )}

      {revealStep === REVEAL_STEP.SUCCESS && (
        <NfitifyModalComponent
          visible
          handleOnCancel={onCloseModal}
          wrapClassName={cx('header__modal confirm-modal modal-revealed', {
            'modal-revealed--1-item': listNft.length === 1,
          })}
          width={listNft.length === 1 ? 545 : 928}
          destroyOnClose
          showIconClose
        >
          <Title className="title">{t('box.congrats')}</Title>
          <div className={cx('confirm-modal__content', { 'grid-3': listNft.length > 1 })}>
            {listNft.map(({ name, imageUrl, rank, _id }: any) => (
              <MyNftCard
                key={_id}
                item={{
                  total: '1',
                  name,
                  imageUrl,
                  rank,
                }}
                type="view-only"
                noBorder
              />
            ))}
          </div>
        </NfitifyModalComponent>
      )}
      {revealStep === REVEAL_STEP.APPROVE && (
        <ModalApproveToken visible onClose={onCloseModal} content={'resell.approveAccesNftContent'} />
      )}
    </div>
  );
};

export default MyBoxTab;
