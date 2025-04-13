import { defaultButton } from '@common//constant/buttonConfig';
import NfityButtonComponent from '@components//Base/Button';
import { Typography } from 'antd';
import { TFunction } from 'next-i18next';
import { convertAddressToDisplayValue } from 'utils';
import IconSuccess from 'public/svg/icon_success.svg';
import Link from 'next/link';
import { WEB_URL } from '@common//constant/url';

const { Paragraph } = Typography;

const approveNftColumns = (t: TFunction, onApprove: (nft: any) => void) => [
  {
    title: t('common.no'),
    dataIndex: 'no',
    key: 'no',
    className: 'column-no',
    align: 'center',
    render: (_text: any, _record: any, index: number) => index + 1,
    width: '10%',
  },
  {
    title: t('redeem.contractAddress'),
    dataIndex: 'contractAddress',
    key: 'contractAddress',
    render: (_text: any, record: any) => (
      <div className="column-address">
        <Link href={`${WEB_URL.COLLECTION}/${record?.urlCode}`}>
          <a target="_blank">
            <img src={record?.logoUrl} alt="" className="column-address__img" />
          </a>
        </Link>

        <div>
          <Link href={`${WEB_URL.COLLECTION}/${record?.urlCode}`}>
            <a target="_blank">
              <div className="column-address__name">{record?.name}</div>
            </a>
          </Link>
          <Paragraph copyable={{ text: record?.contractAddress }}>
            {convertAddressToDisplayValue(record?.contractAddress, 15)}
          </Paragraph>
        </div>
      </div>
    ),
    width: '50%',
  },
  {
    title: t('nft_detail.text_actions'),
    dataIndex: 'isApprove',
    key: 'isApprove',
    render: (_text: any, record: any) => {
      if (record?.isApprove) {
        return (
          <div className="label-approval">
            <img src={IconSuccess} alt="" />
            <span>{t('redeem.successfullApproval')}</span>
          </div>
        );
      }

      return (
        <NfityButtonComponent data={{ ...defaultButton }} handleOnClick={() => onApprove(record)}>
          {t('redeem.approve')}
        </NfityButtonComponent>
      );
    },
    align: 'center',
    width: '40%',
  },
];

export default approveNftColumns;
