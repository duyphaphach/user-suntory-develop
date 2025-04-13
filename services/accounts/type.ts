interface CallBackProps {
  callbackProcessing: any;
  callbackSuccess: any;
  callbackError: any;
  callback: any;
}

export interface BoxDataProps {
  tokenIdOfBox: string;
  openBoxSignature: string;
  collectionAddress: string;
  adminSigner: string;
  listNftSignature: Array<string>;
  tokenIds: Array<string>;
  collectionAddOfNft: Array<string>;
}

interface OpenBox {
  library: any;
  creator: any;
  nftExchangeAddress: string;
  boxData: BoxDataProps;
  internalTxId: any;
  bcData?: string;
  bicoMetaAddress: string;
  chainId: number;
}

export interface AirdropDataType {
  start: any;
  end: any;
  limitation: any;
  amounts: any;
  types: any;
  airdropEventSignature: string;
  tokenIds: Array<string>;
  collections: Array<string>;
  quantities: Array<string>;

  walletAdmin: string;
  airdropClaimSignature: string;
  internalTxId: string;
  total: any;
}

interface ClaimNft {
  library: any;
  creator: any;
  nftExchangeAddress: string;
  airdropData: AirdropDataType;
  internalTxId: any;
  bcData?: string;
  bicoMetaAddress: string;
  chainId: number;
}

export type OpenBoxProps = OpenBox & Partial<CallBackProps>;

export type ClaimNftProps = ClaimNft & Partial<CallBackProps>;
