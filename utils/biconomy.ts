import { ethers } from 'ethers';
import abi from 'ethereumjs-abi';
import { toBuffer } from 'ethereumjs-util';
import CryptoJS from 'crypto-js';

import {
  BICONOMY_ERROR_CODE,
  BICONOMY_MAX_TIME_RETRY,
  BICO_CONTRACT_DATA,
  BICO_GAS_LIMIT,
  BICO_GAS_LIMIT_OPEN_BOX,
  REQUEST_TYPE,
} from '@common//constant/biconomy';
import NftifyJSON from 'common/abi/nftifyExchange.json';
import TokenBiconomyJSON from 'common/abi/tokenBiconomy.json';
import { getContractTokenType, getCurrentTime } from 'utils';
import { CHAIN_TYPE_ERC, INIT_UNIT_256, TYPE_OF_ANT_DESIGN } from '@common//constant';
import BiconomyService from 'services/accounts/BiconomyService';
import showMessage from '@components//Message';

export const getItemBicoTokenType = (nftTokenType: string | number) => {
  return nftTokenType.toString() === CHAIN_TYPE_ERC.ERC_1155.VALUE.toString() ? 1155 : 721;
};

export const showErrorBico = (e: any) => {
  if (Object.values(BICONOMY_ERROR_CODE).includes(e.code)) {
    showMessage(TYPE_OF_ANT_DESIGN.ERROR, e.message);
  }
};

export const getProviderForBicoSign = (library: any) => {
  if (library?.wc || library?.isCoinbaseWallet) {
    return library;
  }
  if (window.ethereum) {
    return new ethers.providers.Web3Provider(window.ethereum);
  }
  return library;
};

export const decryptKey = (data = '') => {
  const iv = data.slice(0, 16);
  const cipherText = data.slice(16, data.length);
  const decrypted = CryptoJS.AES.decrypt(cipherText, process.env.NEXT_PUBLIC_CIPHER || '', {
    iv: CryptoJS.enc.Utf8.parse(iv),
    mode: CryptoJS.mode.CBC,
  });
  const decryptedData = decrypted.toString(CryptoJS.enc.Utf8);
  return decryptedData;
};

export const getRequestType = (isFiat: boolean | undefined, isGasless: boolean | undefined) => {
  if (isFiat) {
    return REQUEST_TYPE.FIAT;
  }
  if (isGasless) {
    return REQUEST_TYPE.GASLESS;
  }
  return REQUEST_TYPE.NORMAL;
};

export const checkUseBiconomy = (bcData?: string) => {
  return !!bcData;
};

export const getSignatureParameters = (signature: string) => {
  if (!ethers.utils.isHexString(signature)) {
    throw new Error('Given value "'.concat(signature, '" is not a valid hex string.'));
  }
  const r = signature.slice(0, 66);
  const s = '0x'.concat(signature.slice(66, 130));
  let v: number | string = '0x'.concat(signature.slice(130, 132));
  v = ethers.BigNumber.from(v).toNumber();
  if (![27, 28].includes(v)) v += 27;
  return {
    r: r,
    s: s,
    v: v,
  };
};

export const constructMetaTransactionMessage = (
  nonce: any,
  userAddress: any,
  contractAddress: any,
  functionSignature: any,
) => {
  return abi.soliditySHA3(
    ['uint256', 'address', 'address', 'bytes'],
    [nonce, userAddress, contractAddress, toBuffer(functionSignature)],
  );
};

export const getBiconomyContract: any = async ({
  library,
  bcData,
  account,
  contractBicoAddress,
  abi,
}: {
  library: any;
  bcData: string;
  account: string;
  contractBicoAddress: string;
  abi?: any;
}) => {
  const apiKey = decryptKey(bcData);
  const biconomy = new BiconomyService().getInstance(apiKey, library);
  let contractBico;
  let maxTimeRetry = 0;
  while (
    !(biconomy.status === biconomy.READY || biconomy.status === biconomy.ERROR) &&
    maxTimeRetry < BICONOMY_MAX_TIME_RETRY
  ) {
    await new Promise((resolve) => {
      return setTimeout(() => {
        resolve(true);
      }, 100);
    });
    maxTimeRetry += 100;
  }

  if (biconomy.status === biconomy.READY) {
    const signer = biconomy.getSignerByAddress(account);
    contractBico = new ethers.Contract(
      contractBicoAddress, // meta_contract_address
      abi || NftifyJSON.abi, // meta_contract_abi
      signer,
    );
  }

  return contractBico;
};

export const buyNowBiconomy = async ({
  library,
  account,
  nftifyExchangeAddress,
  dataBuyNow,
  chainId,
  tokenAddress,
  price,
  tokenID,
  amount,
  bcData,
  callbackProcessing,
  callbackSuccess,
  callbackError,
  nftCreator,
  bicoMetaAddress,
  nftTokenType,
  collectionAddress,
}: {
  library: any;
  account: string;
  dataBuyNow?: any;
  chainId?: string;
  nftifyExchangeAddress?: string;
  tokenAddress: string;
  price: any;
  tokenID: string;
  amount: number | string;
  bcData: string;
  nftCreator: string;
  bicoMetaAddress: string;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
  nftTokenType: string;
  collectionAddress: string;
}) => {
  const contractBico = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: bicoMetaAddress,
  });
  if (!contractBico) {
    callbackError();
  }
  const nonce = await contractBico.nonces(account);
  const contractNftInterface = new ethers.utils.Interface(NftifyJSON.abi);
  const functionSignature = contractNftInterface.encodeFunctionData('buyNowNative', dataBuyNow);
  console.log('function signature: ', functionSignature);
  // const functionSignature = contractNftInterface.encodeFunctionData('increment');

  const contractName = BICO_CONTRACT_DATA.NAME;
  const contractVersion = BICO_CONTRACT_DATA.VERSION;
  const requestName = BICO_CONTRACT_DATA.BUY_FROM_PRIMARY_SALE;
  const requestType = BICO_CONTRACT_DATA.PRIMARY_SALE_REQUEST;

  const domainData = {
    name: contractName,
    version: contractVersion,
    chainId,
    verifyingContract: bicoMetaAddress,
  };

  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    MetaTransaction: [
      { name: 'nonce', type: 'uint256' },
      { name: 'from', type: 'address' },
      { name: 'targetContract', type: 'address' },
      { name: 'request', type: 'string' },
    ],
    Item: [
      { name: 'tokenID', type: 'uint256' },
      { name: 'tokenType', type: 'uint256' },
      { name: 'collection', type: 'address' },
    ],
    BuyRequest: [
      { name: 'metaTx', type: 'MetaTransaction' },
      { name: 'item', type: 'Item' },
      { name: 'quantity', type: 'uint256' },
      { name: 'price', type: 'uint256' },
      { name: 'seller', type: 'address' },
      { name: 'paymentToken', type: 'address' },
    ],
  };
  const value = {
    metaTx: {
      nonce: nonce.toString(), // retrieve from contract
      from: account, // current connected address
      targetContract: nftifyExchangeAddress, // proxy contract's address
      request: requestName,
    },
    item: {
      tokenID: tokenID,
      tokenType: getItemBicoTokenType(nftTokenType),
      collection: collectionAddress,
    },
    quantity: amount, // from input data
    price, // price of each NFT, from input data
    seller: nftCreator, // seller's address, from input data
    paymentToken: tokenAddress, // payment token's address, from input data
  };

  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'BuyRequest',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);
  const { r, s, v } = getSignatureParameters(signature);

  console.log('signature: ', signature);
  const res = await contractBico.executeMetaTransaction(
    [value.item.tokenType, value.item.tokenID, value.quantity, value.price],
    [value.metaTx.from, value.metaTx.targetContract, value.item.collection, value.seller, value.paymentToken],
    [functionSignature, signature],
    requestType,
    v,
    r,
    s,
    { gasLimit: BICO_GAS_LIMIT },
  );
  console.log('respon call function execute meta: ', res);

  const txId = res.hash;
  callbackProcessing(txId);

  const receipt = await res.wait(1);
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess();
  } else {
    callbackError();
  }
  return txId;
};

export const buyFromResellBiconomy = async ({
  library,
  account,
  nftifyExchangeAddress,
  dataBuyResell,
  chainId,
  tokenAddress,
  price,
  tokenID,
  amount,
  bcData,
  callbackProcessing,
  callbackSuccess,
  callbackError,
  seller,
  bicoMetaAddress,
  nftTokenType,
  collectionAddress,
}: {
  library: any;
  account: string;
  dataBuyResell?: any;
  chainId?: string;
  nftifyExchangeAddress?: string;
  tokenAddress: string;
  price: any;
  tokenID: string;
  amount: number | string;
  bcData: string;
  seller: string;
  bicoMetaAddress: string;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
  nftTokenType: string;
  collectionAddress: string;
}) => {
  const contractBico = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: bicoMetaAddress,
  });
  if (!contractBico) {
    callbackError();
  }
  const nonce = await contractBico.nonces(account);
  const contractNftInterface = new ethers.utils.Interface(NftifyJSON.abi);
  const functionSignature = contractNftInterface.encodeFunctionData('sellNowNative', dataBuyResell);
  // const functionSignature = contractNftInterface.encodeFunctionData('increment');

  const contractName = BICO_CONTRACT_DATA.NAME;
  const contractVersion = BICO_CONTRACT_DATA.VERSION;
  const requestName = BICO_CONTRACT_DATA.BUY_FROM_SECONDARY_SALE;
  const requestType = BICO_CONTRACT_DATA.SECONDARY_SALE_REQUEST;

  const domainData = {
    name: contractName,
    version: contractVersion,
    chainId,
    verifyingContract: bicoMetaAddress,
  };

  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    MetaTransaction: [
      { name: 'nonce', type: 'uint256' },
      { name: 'from', type: 'address' },
      { name: 'targetContract', type: 'address' },
      { name: 'request', type: 'string' },
    ],
    Item: [
      { name: 'tokenID', type: 'uint256' },
      { name: 'tokenType', type: 'uint256' },
      { name: 'collection', type: 'address' },
    ],
    BuyRequest: [
      { name: 'metaTx', type: 'MetaTransaction' },
      { name: 'item', type: 'Item' },
      { name: 'quantity', type: 'uint256' },
      { name: 'price', type: 'uint256' },
      { name: 'seller', type: 'address' },
      { name: 'paymentToken', type: 'address' },
    ],
  };
  const value = {
    metaTx: {
      nonce: nonce.toString(), // retrieve from contract
      from: account, // current connected address
      targetContract: nftifyExchangeAddress, // proxy contract's address
      request: requestName,
    },
    item: {
      tokenID: tokenID,
      tokenType: getItemBicoTokenType(nftTokenType),
      collection: collectionAddress,
    },
    quantity: amount, // from input data
    price, // price of each NFT, from input data
    seller, // seller's address, from input data
    paymentToken: tokenAddress, // payment token's address, from input data
  };

  // ----
  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'BuyRequest',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);

  const { r, s, v } = getSignatureParameters(signature);

  const res = await contractBico.executeMetaTransaction(
    [value.item.tokenType, value.item.tokenID, value.quantity, value.price],
    [value.metaTx.from, value.metaTx.targetContract, value.item.collection, value.seller, value.paymentToken],
    [functionSignature, signature],
    requestType,
    v,
    r,
    s,
    { gasLimit: BICO_GAS_LIMIT },
  );
  const txId = res.hash;
  callbackProcessing(txId);

  const receipt = await res.wait(1);
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess();
  } else {
    callbackError();
  }
  return txId;
};

export const cancelOfferBiconomy = async ({
  library,
  account,
  nftifyExchangeAddress,
  dataCancel,
  chainId,
  price,
  tokenID,
  amount,
  bcData,
  bicoMetaAddress,
  nftTokenType,
  collectionAddress,
  callbackProcessing,
  callbackSuccess,
  callbackError,
}: {
  library: any;
  account: string;
  dataCancel?: any;
  chainId: string;
  nftifyExchangeAddress?: string;
  price: any;
  tokenID: string;
  amount: number | string;
  bcData: string;
  bicoMetaAddress: string;
  nftTokenType: string;
  collectionAddress: string;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
}) => {
  const contractBico = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: bicoMetaAddress,
  });
  if (!contractBico) {
    callbackError();
  }
  const nonce = await contractBico.nonces(account);
  const contractNftInterface = new ethers.utils.Interface(NftifyJSON.abi);
  const functionSignature = contractNftInterface.encodeFunctionData('cancelOffer', dataCancel);
  // const functionSignature = contractNftInterface.encodeFunctionData('increment');

  const contractName = BICO_CONTRACT_DATA.NAME;
  const contractVersion = BICO_CONTRACT_DATA.VERSION;
  const requestName = BICO_CONTRACT_DATA.CANCEL_OFFER;
  const requestType = BICO_CONTRACT_DATA.CANCEL_OFFER_REQUEST;

  const domainData = {
    name: contractName,
    version: contractVersion,
    chainId,
    verifyingContract: bicoMetaAddress,
  };

  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    MetaTransaction: [
      { name: 'nonce', type: 'uint256' },
      { name: 'from', type: 'address' },
      { name: 'targetContract', type: 'address' },
      { name: 'request', type: 'string' },
    ],
    Item: [
      { name: 'tokenID', type: 'uint256' },
      { name: 'tokenType', type: 'uint256' },
      { name: 'collection', type: 'address' },
    ],
    CancelOfferRequest: [
      { name: 'metaTx', type: 'MetaTransaction' },
      { name: 'item', type: 'Item' },
      { name: 'quantity', type: 'uint256' },
      { name: 'yourOffer', type: 'uint256' },
    ],
  };
  const value = {
    metaTx: {
      nonce: nonce.toString(), // retrieve from contract
      from: account, // current connected address
      targetContract: nftifyExchangeAddress, // proxy contract's address
      request: requestName,
    },
    item: {
      tokenID: tokenID,
      tokenType: getItemBicoTokenType(nftTokenType),
      collection: collectionAddress,
    },
    quantity: amount, // from input data
    yourOffer: price, // price of each NFT, from input data
  };

  // ----
  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'CancelOfferRequest',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);

  const { r, s, v } = getSignatureParameters(signature);

  const res = await contractBico.executeMetaTransaction(
    [value.item.tokenType, value.item.tokenID, value.quantity, value.yourOffer],
    [value.metaTx.from, value.metaTx.targetContract, value.item.collection],
    [functionSignature, signature],
    requestType,
    v,
    r,
    s,
    { gasLimit: BICO_GAS_LIMIT },
  );
  const txId = res.hash;
  callbackProcessing(txId, true);
  const receipt = await res.wait(1);
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess(txId);
  } else {
    callbackError();
  }
  return txId;
};

export const cancelResellOrderBiconomy = async ({
  library,
  account,
  nftifyExchangeAddress,
  dataCancel,
  chainId,
  price,
  tokenID,
  amount,
  bcData,
  bicoMetaAddress,
  nftTokenType,
  collectionAddress,
  callbackProcessing,
  callbackSuccess,
  callbackError,
}: {
  library: any;
  account: string;
  dataCancel?: any;
  chainId: string;
  nftifyExchangeAddress?: string;
  price: any;
  tokenID: string;
  amount: number | string;
  bcData: string;
  bicoMetaAddress: string;
  nftTokenType: string;
  collectionAddress: string;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
}) => {
  const contractBico = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: bicoMetaAddress,
  });
  if (!contractBico) {
    callbackError();
  }
  const nonce = await contractBico.nonces(account);
  const contractNftInterface = new ethers.utils.Interface(NftifyJSON.abi);
  const functionSignature = contractNftInterface.encodeFunctionData('cancelSaleOrder', dataCancel);

  const contractName = BICO_CONTRACT_DATA.NAME;
  const contractVersion = BICO_CONTRACT_DATA.VERSION;
  const requestName = BICO_CONTRACT_DATA.CANCEL_SALE_ORDER;
  const requestType = BICO_CONTRACT_DATA.CANCEL_SALE_ORDER_REQUEST;

  const domainData = {
    name: contractName,
    version: contractVersion,
    chainId,
    verifyingContract: bicoMetaAddress,
  };

  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    MetaTransaction: [
      { name: 'nonce', type: 'uint256' },
      { name: 'from', type: 'address' },
      { name: 'targetContract', type: 'address' },
      { name: 'request', type: 'string' },
    ],
    Item: [
      { name: 'tokenID', type: 'uint256' },
      { name: 'tokenType', type: 'uint256' },
      { name: 'collection', type: 'address' },
    ],
    CancelSaleOrderRequest: [
      { name: 'metaTx', type: 'MetaTransaction' },
      { name: 'item', type: 'Item' },
      { name: 'quantity', type: 'uint256' },
      { name: 'price', type: 'uint256' },
    ],
  };
  const value = {
    metaTx: {
      nonce: nonce.toString(), // retrieve from contract
      from: account, // current connected address
      targetContract: nftifyExchangeAddress, // proxy contract's address
      request: requestName,
    },
    item: {
      tokenID: tokenID,
      tokenType: getItemBicoTokenType(nftTokenType),
      collection: collectionAddress,
    },
    quantity: amount, // from input data
    price, // price of each NFT, from input data
  };

  // ----
  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'CancelSaleOrderRequest',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);

  const { r, s, v } = getSignatureParameters(signature);

  const res = await contractBico.executeMetaTransaction(
    [value.item.tokenType, value.item.tokenID, value.quantity, value.price],
    [value.metaTx.from, value.metaTx.targetContract, value.item.collection],
    [functionSignature, signature],
    requestType,
    v,
    r,
    s,
    { gasLimit: BICO_GAS_LIMIT },
  );
  const txId = res.hash;
  callbackProcessing(txId);

  const receipt = await res.wait(1);
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess(txId);
  } else {
    callbackError();
  }
  return txId;
};

export const approveCurrencyBiconomy = async ({
  library,
  account,
  nftifyExchangeAddress,
  chainId,
  tokenAddress,
  bcData,
  callbackProcessing,
  callbackSuccess,
  callbackError,
}: {
  library: any;
  account: string;
  chainId?: string;
  nftifyExchangeAddress?: string;
  tokenAddress: string;
  bcData: string;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
}) => {
  const contractToken = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: tokenAddress,
    abi: TokenBiconomyJSON.output.abi,
  });
  if (!contractToken) {
    callbackError();
  }
  const nonce = await contractToken.nonces(account);
  const contractName = await contractToken.name();

  const domainData = {
    name: contractName,
    version: '1',
    chainId,
    verifyingContract: tokenAddress,
  };
  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    Permit: [
      { name: 'owner', type: 'address' },
      { name: 'spender', type: 'address' },
      { name: 'value', type: 'uint256' },
      { name: 'nonce', type: 'uint256' },
      { name: 'deadline', type: 'uint256' },
    ],
  };
  const currentTime = getCurrentTime();
  const value = {
    owner: account,
    spender: nftifyExchangeAddress,
    value: INIT_UNIT_256,
    nonce: nonce.toString(),
    deadline: currentTime + 600,
  };

  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'Permit',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);

  const { r, s, v } = getSignatureParameters(signature);
  const res = await contractToken.permit(value.owner, value.spender, value.value, value.deadline, v, r, s);
  const txId = res.hash;
  callbackProcessing(txId);

  const receipt = await res.wait(1);
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess();
  } else {
    callbackError();
  }
  return txId;
};

export const transferNftBiconomy = async ({
  library,
  account,
  toAddress,
  chainId,
  tokenIdDecimal,
  quantity,
  bcData,
  bicoMetaAddress,
  nftTokenType,
  transferNftAbi,
  collectionAddress,
  nftifyExchangeAddress,
  callbackProcessing,
  callbackSuccess,
  callbackError,
}: {
  library: any;
  account: string;
  chainId: string;
  toAddress: string;
  tokenIdDecimal: string;
  quantity: number | string;
  bcData: string;
  bicoMetaAddress: string;
  nftTokenType: string | number;
  transferNftAbi: any;
  collectionAddress: string;
  nftifyExchangeAddress: string;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
}) => {
  const contractBico = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: bicoMetaAddress,
  });
  if (!contractBico) {
    callbackError();
  }
  const nonce = await contractBico.nonces(account);
  const contractNftInterface = new ethers.utils.Interface(NftifyJSON.abi);
  const functionSignature = contractNftInterface.encodeFunctionData('transferNFT', [
    collectionAddress,
    account,
    toAddress,
    tokenIdDecimal,
    quantity,
    getContractTokenType(nftTokenType),
    [],
  ]);

  const contractName = BICO_CONTRACT_DATA.NAME;
  const contractVersion = BICO_CONTRACT_DATA.VERSION;
  const requestName = BICO_CONTRACT_DATA.TRANSFER_NFT;
  const requestType = BICO_CONTRACT_DATA.TRANSFER_NFT_REQUEST;

  const domainData = {
    name: contractName,
    version: contractVersion,
    chainId,
    verifyingContract: bicoMetaAddress,
  };

  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    MetaTransaction: [
      { name: 'nonce', type: 'uint256' },
      { name: 'from', type: 'address' },
      { name: 'targetContract', type: 'address' },
      { name: 'request', type: 'string' },
    ],
    Item: [
      { name: 'tokenID', type: 'uint256' },
      { name: 'tokenType', type: 'uint256' },
      { name: 'collection', type: 'address' },
    ],
    TransferNFTRequest: [
      { name: 'metaTx', type: 'MetaTransaction' },
      { name: 'item', type: 'Item' },
      { name: 'quantity', type: 'uint256' },
      { name: 'from', type: 'address' },
      { name: 'to', type: 'address' },
    ],
  };
  const value = {
    metaTx: {
      nonce: nonce.toString(), // retrieve from contract
      from: account, // current connected address
      targetContract: nftifyExchangeAddress, // proxy contract's address
      request: requestName,
    },
    item: {
      tokenID: tokenIdDecimal,
      tokenType: getItemBicoTokenType(nftTokenType),
      collection: collectionAddress,
    },
    quantity, // from input data
    from: account,
    to: toAddress,
  };

  // ----
  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'TransferNFTRequest',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);

  const { r, s, v } = getSignatureParameters(signature);

  const res = await contractBico.executeMetaTransaction(
    [value.item.tokenType, value.item.tokenID, value.quantity],
    [value.metaTx.from, value.metaTx.targetContract, value.item.collection, account, toAddress],
    [functionSignature, signature],
    requestType,
    v,
    r,
    s,
    { gasLimit: BICO_GAS_LIMIT },
  );
  const txId = res.hash;
  callbackProcessing(txId);

  const receipt = await res.wait(1);
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess(txId);
  } else {
    callbackError();
  }
  return txId;
};

export const approveTokenColBiconomy = async ({
  library,
  account,
  nftifyExchangeAddress,
  chainId,
  contractAddress,
  bcData,
  abi,
  callbackProcessing,
  callbackSuccess,
  callbackError,
}: {
  library: any;
  account: string;
  chainId?: string;
  nftifyExchangeAddress?: string;
  contractAddress: string;
  bcData: string;
  abi: any;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
}) => {
  const contractCollectionInst = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: contractAddress,
    abi: abi,
  });
  if (!contractCollectionInst) {
    callbackError();
  }
  const contractName = await contractCollectionInst.name();
  const nonce = await contractCollectionInst.nonces(account);

  const domainData = {
    name: contractName,
    version: '1',
    chainId,
    verifyingContract: contractAddress,
  };
  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    Permit: [
      { name: 'owner', type: 'address' },
      { name: 'spender', type: 'address' },
      { name: 'nonce', type: 'uint256' },
      { name: 'deadline', type: 'uint256' },
    ],
  };
  const currentTime = getCurrentTime();
  const value = {
    owner: account,
    spender: nftifyExchangeAddress,
    nonce: nonce.toString(),
    deadline: currentTime + 600,
  };

  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'Permit',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);

  const { r, s, v } = getSignatureParameters(signature);
  const res = await contractCollectionInst.permit(value.owner, value.spender, value.deadline, v, r, s);
  const txId = res.hash;
  callbackProcessing(txId);

  const receipt = await res.wait();
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess();
  } else {
    callbackError();
  }
  return txId;
};

export const openBoxBiconomy = async ({
  library,
  account,
  nftifyExchangeAddress,
  dataOpen,
  amount,
  bcData,
  callbackProcessing,
  callbackSuccess,
  callbackError,
  bicoMetaAddress,
  collectionAddress,
  tokenIdOfBox,
  chainId,
}: {
  library: any;
  account: string;
  dataOpen?: any;
  nftifyExchangeAddress?: string;
  amount: number | string;
  bcData?: string;
  bicoMetaAddress: string;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
  collectionAddress: string;
  tokenIdOfBox: string;
  chainId: string | number;
}) => {
  const contractBico = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: bicoMetaAddress,
  });
  if (!contractBico) {
    callbackError();
  }
  const nonce = await contractBico.nonces(account);
  const contractNftInterface = new ethers.utils.Interface(NftifyJSON.abi);
  const functionSignature = contractNftInterface.encodeFunctionData('openBox', dataOpen);

  const contractName = BICO_CONTRACT_DATA.NAME;
  const contractVersion = BICO_CONTRACT_DATA.VERSION;
  const requestName = BICO_CONTRACT_DATA.OPEN_BOX;
  const requestType = BICO_CONTRACT_DATA.BOX_OPEN_REQUEST;

  const domainData = {
    name: contractName,
    version: contractVersion,
    chainId,
    verifyingContract: bicoMetaAddress,
  };

  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    MetaTransaction: [
      { name: 'nonce', type: 'uint256' },
      { name: 'from', type: 'address' },
      { name: 'targetContract', type: 'address' },
      { name: 'request', type: 'string' },
    ],
    BoxOpenRequest: [
      { name: 'metaTx', type: 'MetaTransaction' },
      { name: 'boxId', type: 'uint256' },
      { name: 'boxAddress', type: 'address' },
      { name: 'quantity', type: 'uint256' },
    ],
  };
  const value = {
    metaTx: {
      nonce: nonce.toString(), // retrieve from contract
      from: account, // current connected address
      targetContract: nftifyExchangeAddress, // proxy contract's address
      request: requestName,
    },
    boxId: tokenIdOfBox,
    boxAddress: collectionAddress,
    quantity: amount, // from input data
  };

  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'BoxOpenRequest',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);
  const { r, s, v } = getSignatureParameters(signature);
  const res = await contractBico.executeMetaTransaction(
    ['1155', value.boxId, value.quantity],
    [value.metaTx.from, value.metaTx.targetContract, value.boxAddress],
    [functionSignature, signature],
    requestType,
    v,
    r,
    s,
    { gasLimit: BICO_GAS_LIMIT_OPEN_BOX },
  );
  const txId = res.hash;
  callbackProcessing(txId);

  const receipt = await res.wait(1);
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess(txId);
  } else {
    callbackError();
  }
  return txId;
};

export const claimAirdropBiconomy = async ({
  library,
  account,
  nftifyExchangeAddress,
  claimData,
  bcData,
  data,
  callbackProcessing,
  callbackSuccess,
  callbackError,
  bicoMetaAddress,
  chainId,
}: {
  library: any;
  account: string;
  claimData?: any;
  nftifyExchangeAddress?: string;
  bcData?: string;
  bicoMetaAddress: string;
  callbackProcessing: Function;
  callbackSuccess: Function;
  callbackError: Function;
  chainId: string | number;
  data: any;
}) => {
  const contractBico = await getBiconomyContract({
    library,
    account,
    bcData,
    contractBicoAddress: bicoMetaAddress,
  });
  if (!contractBico) {
    callbackError();
  }
  const nonce = await contractBico.nonces(account);
  const contractNftInterface = new ethers.utils.Interface(NftifyJSON.abi);
  const functionSignature = contractNftInterface.encodeFunctionData('claimAirdrop', claimData);

  const contractName = BICO_CONTRACT_DATA.NAME;
  const contractVersion = BICO_CONTRACT_DATA.VERSION;
  const requestName = BICO_CONTRACT_DATA.AIRDROP_CLAIM;
  const requestType = BICO_CONTRACT_DATA.AIRDROP_CLAIM_REQUEST;

  const { start, end, limitation, quantity } = data || {};

  const domainData = {
    name: contractName,
    version: contractVersion,
    chainId,
    verifyingContract: bicoMetaAddress,
  };

  const domainType = {
    EIP712Domain: [
      { name: 'name', type: 'string' },
      { name: 'version', type: 'string' },
      { name: 'chainId', type: 'uint256' },
      { name: 'verifyingContract', type: 'address' },
    ],
    MetaTransaction: [
      { name: 'nonce', type: 'uint256' },
      { name: 'from', type: 'address' },
      { name: 'targetContract', type: 'address' },
      { name: 'request', type: 'string' },
    ],
    AirdropClaimRequest: [
      { name: 'metaTx', type: 'MetaTransaction' },
      { name: 'start', type: 'uint256' },
      { name: 'end', type: 'uint256' },
      { name: 'limitation', type: 'uint256' },
      { name: 'quantity', type: 'uint256' },
      { name: 'receiver', type: 'address' },
    ],
  };
  const value = {
    metaTx: {
      nonce: nonce.toString(), // retrieve from contract
      from: account, // current connected address
      targetContract: nftifyExchangeAddress, // proxy contract's address
      request: requestName,
    },
    start,
    end,
    limitation,
    quantity,
    receiver: account,
  };

  const dataToSign = JSON.stringify({
    types: domainType,
    domain: domainData,
    primaryType: 'AirdropClaimRequest',
    message: value,
  });

  const walletProvider = getProviderForBicoSign(library);
  const signature = await walletProvider.send('eth_signTypedData_v4', [account, dataToSign]);
  const { r, s, v } = getSignatureParameters(signature);

  // * -- data [0] start, [1] end, [2] limitation, [3] quantity
  // * -- addrs [0] receiver
  const res = await contractBico.executeMetaTransaction(
    [start, end, limitation, quantity],
    [account],
    [functionSignature, signature],
    requestType,
    v,
    r,
    s,
    { gasLimit: BICO_GAS_LIMIT_OPEN_BOX },
  );
  const txId = res.hash;
  callbackProcessing(txId);

  const receipt = await res.wait(1);
  console.log('receipt', receipt);
  if (receipt.status === 1) {
    callbackSuccess(txId);
  } else {
    callbackError();
  }
  return txId;
};
