import NfitfyModal from '@components//Base/Modal';
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@common//customHook/store';
import { selectStoreDomain } from 'redux/preference/selector';
import { getBurnRedeemDetailStart } from 'redux/burn-redeem/slice';
import { selectBurnRedeemDetail } from 'redux/burn-redeem/selector';
import { Col, Row, Typography } from 'antd';
import cx from 'classnames';
import Link from 'next/link';
import { WEB_URL } from '@common//constant/url';
import ArrowRight from 'public/svg/arrow_righr';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

interface IProps {
  id: string;
  visible: boolean;
  onClose: () => void;
}

const ModalRedeemDetail: React.FC<IProps> = ({ id, visible, onClose }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const host = useAppSelector(selectStoreDomain);
  const data = useAppSelector(selectBurnRedeemDetail);

  const { burnNfts, redeemNfts } = data || {};

  useEffect(() => {
    if (id) {
      dispatch(getBurnRedeemDetailStart({ urlCode: id, host }));
    }
  }, [id]);

  return (
    <NfitfyModal visible={visible} handleOnCancel={onClose} wrapClassName="modal-burn-to-redeem" width={900}>
      <div className="burn-redeem-detail">
        <Title level={5}>{t('redeem.burnRedeemDetails')}</Title>
        <Row gutter={20} className="burn-to-redeem">
          <Col span={11}>
            <div className="redeem-label">{t('redeem.burnNfts')}</div>
            <div className="redeem-section">
              <div className={cx('burn-nfts', { 'burn-nfts--scrollbars': burnNfts?.length > 5 })}>
                {burnNfts?.map((nft: any, index: number) => (
                  <div className="nft-item" key={index}>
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
                      <span>{`x${nft?.quantity}`}</span>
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
                <span>{`x${redeemNfts?.quantity}`}</span>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </NfitfyModal>
  );
};

export default ModalRedeemDetail;
