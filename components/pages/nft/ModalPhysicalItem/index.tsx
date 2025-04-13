import NfitifyModalComponent from '@components//Base/Modal';
import MyCarousel from '@components//MyCarousel';
import { Typography } from 'antd';
const { Title } = Typography;

const ModalPhysicalItem = ({ visible, onCancel, sellOrder }: { visible: boolean; onCancel: any; sellOrder: any }) => {
  const { physicalName, physicalImages, physicalDesc } = sellOrder || {};
  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={onCancel}
      wrapClassName="header__modal modal__physical-item"
      width={545}
    >
      <div className="">
        <Title className="title">{physicalName}</Title>
        <MyCarousel>
          {physicalImages?.map((item: any, index: any) => (
            <div key={index}>
              <img src={item} alt="" />
            </div>
          ))}
        </MyCarousel>
        <div className="modal__physical-item__content">{physicalDesc}</div>
      </div>
    </NfitifyModalComponent>
  );
};
export default ModalPhysicalItem;
