import { Upload, Button, message } from 'antd';
import { CameraFilled } from '@ant-design/icons';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { IMAGE_DEFAULT_FORMAT, IMAGE_MAX_SIZE, IMAGE_MAX_SIZE_MB } from '@common//constant';
import showMessage from '../Message';

const UploadComponent: FC<{
  onChange: any;
  maxSize: number;
  maxSizeMB: number;
  listFileTypeSupport: string[];
}> = ({
  onChange,
  listFileTypeSupport = IMAGE_DEFAULT_FORMAT,
  maxSize = IMAGE_MAX_SIZE,
  maxSizeMB = IMAGE_MAX_SIZE_MB,
}) => {
  const { t } = useTranslation();

  const handleChange = (info: any) => {
    if (info.file.status === 'uploading') {
      return;
    }
    if (info.file.status === 'done') {
      onChange(info.file);
    }
  };

  const handleBeforeUpload = (file: any) => {
    if (!listFileTypeSupport.includes(file.type)) {
      showMessage('error', t('message.E34'));
      return false;
    } else if (file.size > maxSize) {
      showMessage('error', t('message.E25', { size: maxSizeMB }));
      return false;
    }
    return true;
  };

  const dummyRequest = (props: any) => {
    const { onSuccess } = props;
    setTimeout(() => {
      onSuccess('ok');
    }, 0);
  };

  return (
    <Upload
      customRequest={dummyRequest}
      showUploadList={false}
      onChange={handleChange}
      beforeUpload={handleBeforeUpload}
    >
      <Button icon={<CameraFilled />}>{t('common.button_upload')}</Button>
    </Upload>
  );
};

export default UploadComponent;
