import { useEffect, useState } from 'react';
import { useAppSelector } from '@common//customHook/store';
import NfitifyModalComponent from '@components//Base/Modal';
import ActionForModalConfirm from '@components//Base/Modal/ActionForModalConfirm';
import { Space, Typography } from 'antd';
import cx from 'classnames';
import { get, trim } from 'lodash';
import PenEditIcon from 'public/svg/PenEditIcon';
import { useTranslation } from 'next-i18next';
import { selectUserInfo } from 'redux/profile/selector';
import UpdateShippingForm from './UpdateShippingForm';
import { SKIP_PHYSICAL_ITEM } from '@common//constant';
const { Title } = Typography;

const ModalShippingConfirm = ({
  visible,
  onCancel,
  onConfirm,
  onSave,
  viewOnly,
  onSkip,
  shippingInfo,
}: {
  visible: boolean;
  onCancel: any;
  onConfirm?: any;
  viewOnly?: boolean;
  onSave?: any;
  onSkip?: any;
  shippingInfo?: any;
}) => {
  const { t } = useTranslation('common');

  const [shippingDetail, setShippingDetail] = useState<any>({});
  const [isEditing, setIsEditing] = useState(false);

  const accountInfo: any = useAppSelector(selectUserInfo);
  const { username } = accountInfo || {};

  useEffect(() => {
    if (viewOnly) {
      const {
        physicalName,
        physicalImages,
        email,
        streetAddress,
        state,
        city,
        country: nationality,
        zipCode,
        phone: phoneNumber,
      } = shippingInfo || {};

      setShippingDetail({
        email,
        phoneNumber,
        streetAddress,
        state,
        city,
        nationality,
        zipCode,
        physicalName,
        physicalImages,
      });
    } else {
      const { contactEmail: email, phoneNumber, streetAddress, state, city, nationality, zipCode } = accountInfo || {};
      const { physicalName, physicalImages, skipPhysicalItem, customPhysicalMessage } = shippingInfo || {};

      setShippingDetail({
        email,
        phoneNumber,
        streetAddress,
        state,
        city,
        nationality,
        zipCode,
        physicalName,
        physicalImages,
        skipPhysicalItem,
        customPhysicalMessage,
      });
    }
  }, [viewOnly, accountInfo, shippingInfo]);

  const {
    email,
    phoneNumber,
    streetAddress,
    state,
    city,
    nationality,
    zipCode,
    physicalName,
    physicalImages,
    skipPhysicalItem,
    customPhysicalMessage,
  } = shippingDetail || {};
  const address = [streetAddress, city, state, nationality, zipCode].filter((item: any) => item).join(', ');
  const hasNoSkip = skipPhysicalItem === SKIP_PHYSICAL_ITEM.NOT_ALLOW ? true : false;
  return (
    <NfitifyModalComponent
      visible={visible}
      handleOnCancel={onCancel}
      wrapClassName="header__modal modal-shipping"
      width={545}
    >
      <div>
        <Title className="title">{t(viewOnly ? 'shipping.shippingDetail' : 'shipping.shippingConfirm')}</Title>
        {isEditing ? (
          <div className="modal-shipping__content">
            <UpdateShippingForm onClose={onCancel} onsubmit={onSave} />
          </div>
        ) : (
          <>
            <div className="modal-shipping__content">
              {trim(customPhysicalMessage) ? (
                <div className="modal-shipping__des">{trim(customPhysicalMessage)}</div>
              ) : (
                <div
                  className="modal-shipping__des"
                  dangerouslySetInnerHTML={{
                    __html: t(
                      viewOnly
                        ? 'shipping.shippingDetailDes'
                        : skipPhysicalItem === SKIP_PHYSICAL_ITEM.NOT_ALLOW
                        ? 'shipping.shippingConfirmDes'
                        : 'shipping.shippingConfirmDesSkip',
                    ),
                  }}
                />
              )}

              <img className="modal-shipping__img" src={get(physicalImages, [0])} alt="" />
              <div className="modal-shipping__name sub-title--16">{physicalName}</div>
            </div>
            <div className={cx('modal-shipping__detail', { 'detail--only': viewOnly })}>
              <Space size={8}>
                <div className="sub-title--16">{t('shipping.information')}</div>
                {!viewOnly && (
                  <div onClick={() => setIsEditing(true)}>
                    <PenEditIcon />
                  </div>
                )}
              </Space>
              <div>{username}</div>
              <div>{email}</div>
              <div>{phoneNumber}</div>
              <div>{address}</div>
            </div>
            {!viewOnly && (
              <ActionForModalConfirm
                className={cx('modal-shipping__action', { 'modal-shipping__action--no-skip': hasNoSkip })}
                onCancel={onSkip}
                onConfirm={address ? onConfirm : () => setIsEditing(true)}
                cancelBtn={t('common.skip')}
                notShowCancel={hasNoSkip}
              />
            )}
          </>
        )}
      </div>
    </NfitifyModalComponent>
  );
};
export default ModalShippingConfirm;
