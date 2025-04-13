// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import { message } from 'antd';
import classNames from 'classnames';
import { i18n } from 'next-i18next';
import { CheckOutlined } from '@ant-design/icons';

export default function showMessage(msgType?: any, msgContent = 'Something went wrong!', objValue?: any) {
  if (typeof document === 'undefined') {
    return null;
  }
  message.config({
    maxCount: 1,
  });

  let fieldMsg;
  if (objValue && objValue.originMessage) {
    const paramArr = Object.keys(objValue).filter((item: any) => item !== 'originMessage');
    fieldMsg = paramArr.reduce((acc: any, cur: any) => ({ ...acc, [cur]: objValue[cur] }), {});
  } else if (objValue) {
    fieldMsg = Object.keys(objValue).reduce(
      (acc: any, cur: any) => ({ ...acc, [cur]: i18n?.t(`common.${objValue[cur]}`) }),
      {},
    );
  }

  message[msgType]({
    content: i18n?.t(msgContent, fieldMsg) || msgContent,
    className: classNames({
      'message-success': msgType === 'success',
      'message-error': msgType === 'error',
    }),
    duration: 3,
    maxCount: 1,
    style: {
      position: 'absolute',
      right: 0,
    },
    icon: msgType === 'success' && <CheckOutlined />,
  });
}
