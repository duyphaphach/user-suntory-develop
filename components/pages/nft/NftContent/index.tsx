import { BREAKPOINT_SM, NFT_FORMAT } from '@common//constant';
import { Image } from 'antd';
import Modal from 'antd/lib/modal/Modal';
import dynamic from 'next/dynamic';
import cx from 'classnames';
import MediaPlayer from '@components//MediaPlayer';
import { getElementWidth, useWindowSize } from 'utils';
import { useModal } from '@common//customHook';
const ModelView = dynamic(() => import('@components//ModelViewer'), { ssr: false });

const NftContentPreview = ({ contentUrl, fileType, imageUrl }: { contentUrl: any; fileType: any; imageUrl: any }) => {
  const { visible: visibleModalDetail, onOpenModal: onOpenModalDetail, onCloseModal: onCloseModalDetail } = useModal();

  const nftWidth = getElementWidth('select-nft');
  const [width] = useWindowSize();
  const isMobile = width < BREAKPOINT_SM;

  return (
    <div id="select-nft" className={cx('nft-preview', fileType === NFT_FORMAT.MODEL && 'preview--not-3d')}>
      {fileType === NFT_FORMAT.AUDIO && (
        <div className="nft-preview__audio__wrapper">
          <img src={imageUrl} className="nft-preview__audio__img" />
          <MediaPlayer
            src={contentUrl}
            wrapperClassName="nft-preview__audio"
            controllerClassName="nft-preview__audio__controller"
          />
        </div>
      )}
      {fileType === NFT_FORMAT.VIDEO && (
        <MediaPlayer
          src={contentUrl}
          isVideo
          controllerClassName="nft-preview__video__controller"
          videoClassName={cx({ 'nft-preview__video__display': !isMobile })}
          autoPlay
          width={nftWidth}
        />
      )}
      {fileType === NFT_FORMAT.IMAGE && (
        <Image
          src={contentUrl}
          className="nft-preview__img-content nft-preview__img-content--bg-card"
          alt="Nft Image"
        />
      )}
      {fileType === NFT_FORMAT.MODEL && (
        <>
          <div className="model-viewer__preview" onClick={onOpenModalDetail}>
            <ModelView auto-rotate autoplay camera-controls src={contentUrl} />
          </div>

          <Modal
            visible={visibleModalDetail}
            onOk={onCloseModalDetail}
            onCancel={onCloseModalDetail}
            maskClosable
            wrapClassName="model-viewer__modal"
          >
            <div className="model-viewer__preview">
              <ModelView auto-rotate autoplay camera-controls src={contentUrl} />
            </div>
          </Modal>
        </>
      )}
    </div>
  );
};
export default NftContentPreview;
