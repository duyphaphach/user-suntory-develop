import EllipsisText from '@components//EllipsisText';
import Table from '@components//Table';
import { Typography } from 'antd';

import { TFunction, useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import { selectStoreInfo } from 'redux/preference/selector';
import { getWhiteListDetailApi } from 'services/NFT';
import { convertAddressToDisplayValue } from 'utils';
import { WHITELIST_CHAINS_SUPPORTED, WHITELIST_TYPES } from './constants';
import IconCopy from 'public/svg/iconCopy';

type Props = { whitelistId: string };

const { Title, Paragraph } = Typography;

enum PurchaseLimiteType {
  Limited = 'limited',
  Unlimited = 'unlimited',
}
const columneSpecificAddress = (t: TFunction) => [
  {
    title: t('common.no'),
    dataIndex: 'no',
    key: 'no',
    width: '10%',
  },

  {
    title: t('nft_detail.column_wallet_address'),
    dataIndex: 'payoutAddress',
    key: 'payoutAddress',
  },
];

const columnToken = () => [
  {
    title: 'No',
    dataIndex: 'no',
    key: 'no',
  },
  {
    title: 'Network',
    dataIndex: 'network',
    key: 'network',
    render: (data: any) => {
      return (
        <div className="d-flex align-items-center" style={{ maxHeight: 20 }}>
          <img src={data?.icon} alt="" />
          <span className="ml-2">{data?.shortName}</span>
        </div>
      );
    },
  },
  { title: 'Token Symbol', dataIndex: 'symbol', key: 'symbol' },
  { title: 'Required Amount', dataIndex: 'amount', key: 'amount' },
];

const columnNFT = () => [
  {
    title: 'No',
    dataIndex: 'no',
    key: 'no',
  },
  {
    title: 'NFT Name',
    dataIndex: 'nft',
    key: 'nft',
    render: (data: any) => (
      <div className="d-flex align-items-center">
        <img src={data?.imageUrl} alt="" style={{ width: 80, marginRight: 10 }} />
        <span className="ml-2">{data?.name}</span>
      </div>
    ),
  },
  {
    title: 'Required Minimum Amount',
    dataIndex: 'amount',
    key: 'amount',
  },
];

const columnContract = () => [
  {
    title: 'No',
    dataIndex: 'no',
    key: 'no',
  },
  {
    title: 'Network',
    dataIndex: 'network',
    key: 'network',
    render: (data: any) => {
      return (
        <div style={{ maxHeight: 20, display: 'flex', alignItems: 'center' }}>
          <img src={data?.icon} alt="" style={{ height: 30, width: 30 }} />
          <span className="ml-2">{data?.shortName}</span>
        </div>
      );
    },
  },
  {
    title: 'Smart Contract Interaction',
    dataIndex: 'contract_address',
    key: 'contract_address',
    render: (address: string) => (
      <Paragraph style={{ textAlign: 'left' }} copyable={{ text: address, icon: <IconCopy /> }}>
        {convertAddressToDisplayValue(address)}
      </Paragraph>
    ),
  },
];

const WhitelistTab = ({ whitelistId }: Props) => {
  const { t } = useTranslation();
  const [data, setData] = useState<any>(null);
  const [loading, setIsloading] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        setIsloading(true);
        const { data } = await getWhiteListDetailApi(whitelistId);
        setData(data?.result);
      } catch (error) {}
      setIsloading(false);
    })();
  }, [selectStoreInfo]);
  const network = (chainId: number | number) => {
    return WHITELIST_CHAINS_SUPPORTED[+chainId];
  };

  const tokenDatasource = () => {
    return data?.conditions?.tokens
      ? data?.conditions?.tokens?.map((item: any, i: number) => ({
          no: i + 1,
          network: network(item?.chainId),
          symbol: item?.symbol,
          amount: item?.amount,
        }))
      : [];
  };

  const nftDatasource = () =>
    data?.conditions?.nfts
      ? data?.conditions?.nfts?.map((item: any, i: number) => ({
          no: i + 1,
          nft: { name: item?.name, imageUrl: item?.imageUrl },
          amount: item?.amount,
        }))
      : [];

  const contractDatasource = () =>
    data?.conditions?.contracts
      ? data?.conditions?.contracts?.map((item: any, i: number) => ({
          no: i + 1,
          network: network(item?.chainId),
          contract_address: item?.address,
        }))
      : [];

  return loading ? (
    <>...</>
  ) : (
    <div className="whitelist-tabs">
      <div className="purchase-limit">
        Purchase Limit: {data?.purchaseLimitType === PurchaseLimiteType.Limited ? data?.numberPerCustomer : 'Unlimited'}
      </div>

      {data?.type === WHITELIST_TYPES.SPECIFIC ? (
        <Table
          scroll={{ y: 356 }}
          pagination={false}
          columns={columneSpecificAddress(t)}
          dataSource={data?.whitelistAddresses?.map((item: any, index: any) => ({
            no: index + 1,
            payoutAddress: item?.toString() || '',
          }))}
        />
      ) : (
        <>
          {data?.conditions?.isEnableToken && (
            <>
              <br />
              <Paragraph style={{ textAlign: 'left' }}>Token</Paragraph>
              <Table columns={columnToken()} dataSource={tokenDatasource()} pagination={false} />
            </>
          )}
          {data?.conditions?.isEnableNft && (
            <>
              <br />
              <Paragraph style={{ textAlign: 'left' }}>NFT</Paragraph>
              <Table columns={columnNFT()} dataSource={nftDatasource()} pagination={false} />
            </>
          )}

          {data?.conditions?.isEnableContract && (
            <>
              <br />
              <Paragraph style={{ textAlign: 'left' }}>Smart Contract Interaction</Paragraph>
              <Table columns={columnContract()} dataSource={contractDatasource()} pagination={false} />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default WhitelistTab;
