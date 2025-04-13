import {
  CardanoMainnetChainIdDec,
  CardanoMainnetChainIdDecReal,
  CardanoTestnetChainIdDec,
  CardanoTestnetChainIdDecReal,
  LIST_CARDANO_CHAIN,
  TYPE_OF_ANT_DESIGN,
} from '@common//constant';
import NamiWalletService, { Cardano } from 'services/NamiWalletService';
import { get, isEmpty } from 'lodash';
import { addrToPubKeyHash, bytesToHex, getTxBuilder, hexToBytes } from './coreUtilCardano';
import {
  BUY_CARDANO_CPU,
  BUY_CARDANO_MEM,
  CANCEL_SO_CARDANO_CPU,
  CANCEL_SO_CARDANO_MEM,
  COLLATERAL_NAMI_AMOUNT,
  CONTRACT_CARDANO_EVENT,
  COST_MODEL_VAL,
  DEFAULT_FEE_BUY_CARDANO,
  DEFAULT_FEE_CANCEL_CARDANO,
  LOCK_AMOUNT_PUT_ON_SALE,
  MIN_FEE_CARDANO,
  TOKEN_ADA_DECIMAL,
} from '@common//constant/cardano';
import BigNumber from 'bignumber.js';
import { multipliedByBig } from './bigNumber';
import showMessage from '@components//Message';
import LoaderNami from 'services/NamiWalletService/loaderNami';

export const getIsCardanoChain = (networkType?: number) => {
  if (!networkType) {
    return false;
  }
  if (LIST_CARDANO_CHAIN.includes(networkType)) {
    return true;
  }
  return false;
};

export const getNetworkTypeFromRealChain = (chainId: number) => {
  if (chainId === CardanoMainnetChainIdDecReal) {
    return CardanoMainnetChainIdDec;
  }
  if (chainId === CardanoTestnetChainIdDecReal) {
    return CardanoTestnetChainIdDec;
  }
  return '';
};

export const getNamiService = async () => {
  const CardanoLoader = await Cardano();
  const namiService = new NamiWalletService(CardanoLoader, window.cardano?.nami).getInstance(
    CardanoLoader,
    window.cardano?.nami,
  );
  return namiService;
};

export const getAndEnableNamiService = async (autoEnable = true) => {
  let namiAddress, chainIdNami;
  const namiService = await getNamiService();

  try {
    const isEnable = await namiService.isEnabled();

    if (!autoEnable) {
      await namiService.enable();
    }
    if (isEnable) {
      namiAddress = await namiService.getAddress();
      chainIdNami = await namiService.getNetworkId();
    }
  } catch (e) {
    console.log('e', e);
  }
  return {
    namiService,
    namiAddress,
    chainIdNami,
  };
};

export const convertStringToHex = (data: string) => {
  let result = '';
  for (let index = 0; index <= data.length - 1; index++) {
    const hex = Number(data.charCodeAt(index)).toString(16);
    result += hex;
  }
  return result;
};

export const handleBuyNowCardano = async (resellOrderData: any, nftData: any) => {
  try {
    const CardanoWasm = LoaderNami.Cardano;
    const scriptContractAddress = get(resellOrderData, 'metadata.cardanoContractAddress');
    const cborHexContract = get(resellOrderData, 'metadata.cardanoContractCborHex');
    const { tokenId } = nftData;
    const nftPolicy = nftData.collection.contractAddress;
    const txBuilder = getTxBuilder();
    const { namiService } = await getAndEnableNamiService();
    const cardanoApi = namiService.NamiEnabled;
    const ScriptAddress = CardanoWasm.Address.from_bech32(scriptContractAddress);
    const changeAddress = await cardanoApi.getChangeAddress();
    const shelleyChangeAddress = CardanoWasm.Address.from_bytes(hexToBytes(changeAddress));
    const currentUserBench32 = shelleyChangeAddress.to_bech32();
    const txPutOnSale = CardanoWasm.TransactionInput.new(
      CardanoWasm.TransactionHash.from_bytes(Buffer.from(resellOrderData.txIdPutOnSale, 'hex')),
      get(resellOrderData, 'metadata.output_index'),
    );
    const assetValPutOnsale = CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(LOCK_AMOUNT_PUT_ON_SALE.toString()));
    const assetMAPutOnsale = CardanoWasm.MultiAsset.new();
    const assetPutOnsale = CardanoWasm.Assets.new();

    assetPutOnsale.insert(
      CardanoWasm.AssetName.new(hexToBytes(convertStringToHex(tokenId))),
      CardanoWasm.BigNum.from_str('1'),
    );
    assetMAPutOnsale.insert(CardanoWasm.ScriptHash.from_bytes(hexToBytes(nftPolicy)), assetPutOnsale);
    assetValPutOnsale.set_multiasset(assetMAPutOnsale);

    const hexInputUtxos = await cardanoApi.getUtxos();
    let allAssets: any = {};
    let totalCoin = new BigNumber(0);
    const txInputsBuilder = CardanoWasm.TxInputsBuilder.new();
    const serviceFee = resellOrderData.fee;

    const { priceServiceFee, priceRoyaltyFee, priceForSeller } = getPriceData({
      sellOrderPrice: resellOrderData.price,
      coinDecimal: TOKEN_ADA_DECIMAL,
      serviceFee,
      royaltyFee: nftData.royaltyFee,
    });
    const seller = get(resellOrderData, 'metadata.seller');
    const sellerAddress = CardanoWasm.Address.from_bech32(seller);
    const walletAdmin = get(resellOrderData, 'metadata.walletAdmin');
    const walletAdminAddress = CardanoWasm.Address.from_bech32(walletAdmin);

    const datum = getDatumFromData({
      sellOrderId: resellOrderData._id,
      priceForSeller,
      priceServiceFee,
      priceRoyaltyFee,
      seller,
      walletAdmin,
      creator: nftData.creator,
    });
    const plutusListRedeemer = CardanoWasm.PlutusList.new();
    plutusListRedeemer.add(CardanoWasm.PlutusData.new_bytes(hexToBytes(resellOrderData._id))); // sell order id

    const redeemerData = CardanoWasm.PlutusData.new_constr_plutus_data(
      CardanoWasm.ConstrPlutusData.new(CardanoWasm.BigNum.from_str(CONTRACT_CARDANO_EVENT.BUY), plutusListRedeemer),
    );

    txInputsBuilder.add_input(ScriptAddress, txPutOnSale, assetValPutOnsale);

    for (let i = 0; i < hexInputUtxos.length; i++) {
      const wasmUtxo = CardanoWasm.TransactionUnspentOutput.from_bytes(hexToBytes(hexInputUtxos[i]));
      const curUtxoValue = wasmUtxo.output().amount();
      const val = curUtxoValue.coin().to_str();
      totalCoin = totalCoin.plus(new BigNumber(val));
      const assetInUtxo = namiService.reduceWasmMultiasset(
        curUtxoValue.multiasset(),
        (res: any, asset: any) => {
          res[asset.assetId] = asset;
          return res;
        },
        {},
      );
      allAssets = {
        ...allAssets,
        ...assetInUtxo,
      };
      txInputsBuilder.add_input(wasmUtxo.output().address(), wasmUtxo.input(), wasmUtxo.output().amount());
    }
    txBuilder.set_inputs(txInputsBuilder);
    const allInputs = txInputsBuilder.inputs();
    const numberOfInput = allInputs.len();
    let indexRedeemer = 0;
    for (let i = 0; i < numberOfInput; i++) {
      const curInput = allInputs.get(i);
      const txId = bytesToHex(curInput.transaction_id().to_bytes());
      if (txId?.toString() === resellOrderData.txIdPutOnSale?.toString()) {
        indexRedeemer = i;
      }
    }

    txBuilder.set_fee(CardanoWasm.BigNum.from_str(DEFAULT_FEE_BUY_CARDANO.toString()));
    const scripts = CardanoWasm.PlutusScripts.new();
    scripts.add(CardanoWasm.PlutusScript.from_bytes(Buffer.from(cborHexContract, 'hex'))); //from cbor of plutus script
    // Add outputs
    const outputVal = LOCK_AMOUNT_PUT_ON_SALE;

    const assetValReceive = CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(outputVal.toString()));
    const assetMAReceive = CardanoWasm.MultiAsset.new();
    const assetReceive = CardanoWasm.Assets.new();

    assetReceive.insert(
      CardanoWasm.AssetName.new(hexToBytes(convertStringToHex(tokenId))),
      CardanoWasm.BigNum.from_str('1'),
    );
    assetMAReceive.insert(CardanoWasm.ScriptHash.from_bytes(hexToBytes(nftPolicy)), assetReceive);
    assetValReceive.set_multiasset(assetMAReceive);
    txBuilder.add_output(CardanoWasm.TransactionOutput.new(shelleyChangeAddress, assetValReceive));

    txBuilder.add_output(
      CardanoWasm.TransactionOutput.new(
        walletAdminAddress,
        CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(priceServiceFee.toString())),
      ),
    );

    txBuilder.add_output(
      CardanoWasm.TransactionOutput.new(
        sellerAddress,
        CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(priceForSeller)),
      ),
    );
    const creatorAddress = CardanoWasm.Address.from_bech32(nftData.creator);
    txBuilder.add_output(
      CardanoWasm.TransactionOutput.new(
        creatorAddress,
        CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(priceRoyaltyFee)),
      ),
    );

    const totalCoinRes = totalCoin
      .minus(new BigNumber(priceForSeller))
      .minus(new BigNumber(priceServiceFee))
      .minus(new BigNumber(priceRoyaltyFee))
      .minus(new BigNumber(DEFAULT_FEE_BUY_CARDANO.toString()));
    const resAssetVal = CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(totalCoinRes.toString()));

    const resAssetMA = CardanoWasm.MultiAsset.new();
    const allAssetValues = Object.values(allAssets);
    const allDataByPolicy: any = {};
    allAssetValues.forEach((item: any) => {
      const { policyId } = item;
      if (allDataByPolicy[policyId]) {
        allDataByPolicy[policyId] = [...allDataByPolicy[policyId], item];
      } else {
        allDataByPolicy[policyId] = [item];
      }
    });
    Object.values(allDataByPolicy).forEach((policyIdItems: any) => {
      const assetRests = CardanoWasm.Assets.new();

      policyIdItems.forEach((assetItem: any) => {
        const { name, amount, tokenId } = assetItem;
        assetRests.insert(
          CardanoWasm.AssetName.new(tokenId || hexToBytes(name)),
          CardanoWasm.BigNum.from_str(amount.toString()),
        );
      });
      const oneItem = policyIdItems[0];

      resAssetMA.insert(CardanoWasm.ScriptHash.from_bytes(hexToBytes(oneItem.policyId)), assetRests);
    });

    if (!isEmpty(allAssets)) {
      resAssetVal.set_multiasset(resAssetMA);
    }
    const txRestData = CardanoWasm.TransactionOutput.new(shelleyChangeAddress, resAssetVal);
    const curUtxoValue = txRestData.amount();
    const val = curUtxoValue.coin().to_str();
    totalCoin = totalCoin.plus(new BigNumber(val));
    txBuilder.add_output(txRestData);
    const txBody = txBuilder.build();

    const inputs = CardanoWasm.TransactionInputs.new();

    const hexCollateralUtxos = await window.cardano.getCollateral(COLLATERAL_NAMI_AMOUNT);
    if (isEmpty(hexCollateralUtxos)) {
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E154', {
        originMessage: true,
        amount: DEFAULT_FEE_BUY_CARDANO / 10 ** TOKEN_ADA_DECIMAL,
      });
      return '';
    }
    for (let i = 0; i < hexCollateralUtxos.length; i++) {
      const wasmUtxo = CardanoWasm.TransactionUnspentOutput.from_bytes(hexToBytes(hexCollateralUtxos[i]));
      console.log('tx', bytesToHex(wasmUtxo.input().transaction_id().to_bytes()));
      inputs.add(wasmUtxo.input());
    }
    const datums = CardanoWasm.PlutusList.new();

    const datumHash = CardanoWasm.hash_plutus_data(datum);
    datums.add(datum);
    const redeemers = CardanoWasm.Redeemers.new();

    const redeemer = CardanoWasm.Redeemer.new(
      CardanoWasm.RedeemerTag.new_spend(),
      CardanoWasm.BigNum.from_str(indexRedeemer.toString()),
      redeemerData,
      CardanoWasm.ExUnits.new(
        CardanoWasm.BigNum.from_str(BUY_CARDANO_MEM.toString()),
        CardanoWasm.BigNum.from_str(BUY_CARDANO_CPU.toString()),
      ),
    );
    redeemers.add(redeemer);

    // Tx witness
    const transactionWitnessSet = CardanoWasm.TransactionWitnessSet.new();

    transactionWitnessSet.set_plutus_scripts(scripts);
    transactionWitnessSet.set_plutus_data(datums);
    transactionWitnessSet.set_redeemers(redeemers);

    const cost_model_vals = COST_MODEL_VAL;

    const costModel = CardanoWasm.CostModel.new();
    cost_model_vals.forEach((x, i) => costModel.set(i, CardanoWasm.Int.new_i32(x)));

    const costModels = CardanoWasm.Costmdls.new();
    costModels.insert(CardanoWasm.Language.new_plutus_v1(), costModel);

    const scriptDataHash = CardanoWasm.hash_script_data(redeemers, costModels, datums);

    txBody.set_script_data_hash(scriptDataHash);

    txBody.set_collateral(inputs);
    if (currentUserBench32 === nftData.creator?.toString()) {
      const baseAddress: any = CardanoWasm.BaseAddress.from_address(shelleyChangeAddress);
      const requiredSigners = CardanoWasm.Ed25519KeyHashes.new();
      requiredSigners.add(baseAddress?.payment_cred()?.to_keyhash());

      txBody.set_required_signers(requiredSigners);
    }

    const tx = CardanoWasm.Transaction.new(
      txBody,
      CardanoWasm.TransactionWitnessSet.from_bytes(transactionWitnessSet.to_bytes()),
    );

    const unsignHex = bytesToHex(tx.to_bytes());
    let txVkeyWitnesses = await cardanoApi.signTx(unsignHex, true);
    txVkeyWitnesses = CardanoWasm.TransactionWitnessSet.from_bytes(Buffer.from(txVkeyWitnesses, 'hex'));

    transactionWitnessSet.set_vkeys(txVkeyWitnesses.vkeys());

    const signedTx = CardanoWasm.Transaction.new(tx.body(), transactionWitnessSet);

    const submittedTxHash = await cardanoApi.submitTx(
      Buffer.from(signedTx.to_bytes(), 'utf8' as unknown as any).toString('hex'),
    );
    console.log(submittedTxHash);
    return submittedTxHash;
  } catch (e) {
    console.log('e :>> ', e);
    showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E150');
    return '';
  }
};

export const getFeePriceCardano = (priceInContract: any, fee: any, isDivideDecimal?: boolean, coinDecimal?: any) => {
  if (!priceInContract || priceInContract === '0') {
    return '0';
  }
  let feePrice = new BigNumber(priceInContract).multipliedBy(new BigNumber(fee)).dividedBy(100);
  if (feePrice.isLessThan(new BigNumber(MIN_FEE_CARDANO))) {
    feePrice = new BigNumber(MIN_FEE_CARDANO.toString());
  }
  if (isDivideDecimal) {
    return feePrice
      .dividedBy(10 ** coinDecimal)
      .decimalPlaces(0)
      .toString();
  }
  return feePrice.decimalPlaces(0).toString();
};

export const getDatumFromData = ({
  sellOrderId,
  priceForSeller,
  priceServiceFee,
  priceRoyaltyFee,
  seller,
  walletAdmin,
  creator,
}: {
  sellOrderId: string;
  priceForSeller: string;
  priceServiceFee: string;
  priceRoyaltyFee: string;
  seller: string | undefined;
  walletAdmin: string;
  creator: string;
}) => {
  const walletPubkeyHash = addrToPubKeyHash(seller);
  const walletAdminPubkeyHash = addrToPubKeyHash(walletAdmin);
  const creatorPubkeyHash = addrToPubKeyHash(creator);
  const CardanoWasm = LoaderNami.Cardano;
  const plutusList = CardanoWasm.PlutusList.new();
  plutusList.add(CardanoWasm.PlutusData.new_bytes(hexToBytes(sellOrderId))); // sell order id
  plutusList.add(CardanoWasm.PlutusData.new_integer(CardanoWasm.BigInt.from_str(priceForSeller))); // nftPrice
  plutusList.add(CardanoWasm.PlutusData.new_integer(CardanoWasm.BigInt.from_str(priceServiceFee))); // serviceFee
  plutusList.add(CardanoWasm.PlutusData.new_integer(CardanoWasm.BigInt.from_str(priceRoyaltyFee))); // serviceFee

  plutusList.add(CardanoWasm.PlutusData.new_bytes(hexToBytes(walletPubkeyHash))); // seller
  plutusList.add(CardanoWasm.PlutusData.new_bytes(hexToBytes(walletAdminPubkeyHash))); // platform
  plutusList.add(CardanoWasm.PlutusData.new_bytes(hexToBytes(creatorPubkeyHash))); // platform
  const datum = CardanoWasm.PlutusData.new_constr_plutus_data(
    CardanoWasm.ConstrPlutusData.new(CardanoWasm.BigNum.from_str('0'), plutusList),
  );
  return datum;
};

export const getPriceData = ({
  sellOrderPrice,
  coinDecimal,
  serviceFee,
  royaltyFee,
}: {
  sellOrderPrice: string | number;
  coinDecimal: number;
  serviceFee: number;
  royaltyFee: number;
}) => {
  const totalPrice = multipliedByBig(sellOrderPrice, 10 ** coinDecimal);
  const priceServiceFee = getFeePriceCardano(totalPrice, serviceFee);
  const priceRoyaltyFee = getFeePriceCardano(totalPrice, royaltyFee);
  const priceForSeller = new BigNumber(totalPrice)
    .minus(new BigNumber(priceServiceFee))
    .minus(new BigNumber(priceRoyaltyFee))
    .plus(LOCK_AMOUNT_PUT_ON_SALE)
    .toString();
  return {
    priceServiceFee,
    priceRoyaltyFee,
    priceForSeller,
  };
};

export const handleCancelCardano = async (resellOrderData: any, coinDecimal: any, nft: any) => {
  if (isEmpty(resellOrderData)) {
    return null;
  }
  try {
    const scriptContractAddress =
      get(resellOrderData, 'metadata.cardanoContractAddress') || get(resellOrderData, 'metadata.contractCardano');
    const cborHexContract = get(resellOrderData, 'metadata.cardanoContractCborHex');
    const { tokenId, royaltyFee, creator } = nft;
    const nftPolicy = nft.collection.contractAddress;
    const txBuilder = getTxBuilder();
    const { namiService } = await getAndEnableNamiService();
    const cardanoApi = namiService.NamiEnabled;
    const CardanoWasm = LoaderNami.Cardano;
    const ScriptAddress = CardanoWasm.Address.from_bech32(scriptContractAddress);
    const changeAddress = await cardanoApi.getChangeAddress();
    const shelleyChangeAddress = CardanoWasm.Address.from_bytes(hexToBytes(changeAddress));
    const txPutOnSale = CardanoWasm.TransactionInput.new(
      CardanoWasm.TransactionHash.from_bytes(Buffer.from(resellOrderData.txIdPutOnSale, 'hex')),
      get(resellOrderData, 'metadata.output_index'),
    );
    const assetValPutOnsale = CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(LOCK_AMOUNT_PUT_ON_SALE.toString()));
    const assetMAPutOnsale = CardanoWasm.MultiAsset.new();
    const assetPutOnsale = CardanoWasm.Assets.new();

    assetPutOnsale.insert(
      CardanoWasm.AssetName.new(hexToBytes(convertStringToHex(tokenId))),
      CardanoWasm.BigNum.from_str('1'),
    );

    assetMAPutOnsale.insert(CardanoWasm.ScriptHash.from_bytes(hexToBytes(nftPolicy)), assetPutOnsale);
    assetValPutOnsale.set_multiasset(assetMAPutOnsale);

    txBuilder.add_input(ScriptAddress, txPutOnSale, assetValPutOnsale); // how much lovelace is at that UTXO
    txBuilder.set_fee(CardanoWasm.BigNum.from_str(DEFAULT_FEE_CANCEL_CARDANO.toString()));
    const scripts = CardanoWasm.PlutusScripts.new();
    scripts.add(CardanoWasm.PlutusScript.from_bytes(Buffer.from(cborHexContract, 'hex'))); //from cbor of plutus script

    // Add outputs
    const outputVal = LOCK_AMOUNT_PUT_ON_SALE - DEFAULT_FEE_CANCEL_CARDANO;

    const assetVal = CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(outputVal.toString()));
    const assetMA = CardanoWasm.MultiAsset.new();
    const asset = CardanoWasm.Assets.new();

    asset.insert(CardanoWasm.AssetName.new(hexToBytes(convertStringToHex(tokenId))), CardanoWasm.BigNum.from_str('1'));

    assetMA.insert(CardanoWasm.ScriptHash.from_bytes(hexToBytes(nftPolicy)), asset);
    assetVal.set_multiasset(assetMA);
    txBuilder.add_output(CardanoWasm.TransactionOutput.new(shelleyChangeAddress, assetVal));

    // once the transaction is ready, we build it to get the tx body without witnesses
    const txBody = txBuilder.build();

    const inputs = CardanoWasm.TransactionInputs.new();

    const hexCollateralUtxos = await window.cardano.getCollateral(COLLATERAL_NAMI_AMOUNT);
    for (let i = 0; i < hexCollateralUtxos.length; i++) {
      const wasmUtxo = CardanoWasm.TransactionUnspentOutput.from_bytes(hexToBytes(hexCollateralUtxos[i]));
      inputs.add(wasmUtxo.input());
    }

    const datums = CardanoWasm.PlutusList.new();
    const addressHex = Buffer.from((await cardanoApi.getUsedAddresses())[0], 'hex');
    const addressBench = CardanoWasm.BaseAddress.from_address(CardanoWasm.Address.from_bytes(addressHex))
      ?.to_address()
      ?.to_bech32();
    const serviceFee = resellOrderData.fee;
    const { priceServiceFee, priceRoyaltyFee, priceForSeller } = getPriceData({
      sellOrderPrice: resellOrderData.price,
      coinDecimal,
      serviceFee,
      royaltyFee,
    });

    const datum = getDatumFromData({
      sellOrderId: resellOrderData._id,
      priceForSeller,
      priceServiceFee,
      priceRoyaltyFee,
      seller: addressBench,
      walletAdmin: resellOrderData.metadata?.walletAdmin,
      creator,
    });
    const datumHash = CardanoWasm.hash_plutus_data(datum);
    datums.add(datum);
    const redeemers = CardanoWasm.Redeemers.new();

    const redeemerData = CardanoWasm.PlutusData.new_constr_plutus_data(
      CardanoWasm.ConstrPlutusData.new(
        CardanoWasm.BigNum.from_str(CONTRACT_CARDANO_EVENT.CANCEL),
        CardanoWasm.PlutusList.new(),
      ),
    );

    const redeemer = CardanoWasm.Redeemer.new(
      CardanoWasm.RedeemerTag.new_spend(),
      CardanoWasm.BigNum.from_str('0'),
      redeemerData,
      CardanoWasm.ExUnits.new(
        CardanoWasm.BigNum.from_str(CANCEL_SO_CARDANO_MEM.toString()),
        CardanoWasm.BigNum.from_str(CANCEL_SO_CARDANO_CPU.toString()),
      ),
    );

    redeemers.add(redeemer);

    // Tx witness
    const transactionWitnessSet = CardanoWasm.TransactionWitnessSet.new();

    transactionWitnessSet.set_plutus_scripts(scripts);
    transactionWitnessSet.set_plutus_data(datums);
    transactionWitnessSet.set_redeemers(redeemers);

    const cost_model_vals = COST_MODEL_VAL;

    const costModel = CardanoWasm.CostModel.new();
    cost_model_vals.forEach((x, i) => costModel.set(i, CardanoWasm.Int.new_i32(x)));

    const costModels = CardanoWasm.Costmdls.new();
    costModels.insert(CardanoWasm.Language.new_plutus_v1(), costModel);

    const scriptDataHash = CardanoWasm.hash_script_data(redeemers, costModels, datums);
    txBody.set_script_data_hash(scriptDataHash);

    txBody.set_collateral(inputs);

    const baseAddress: any = CardanoWasm.BaseAddress.from_address(shelleyChangeAddress);
    const requiredSigners = CardanoWasm.Ed25519KeyHashes.new();
    requiredSigners.add(baseAddress?.payment_cred()?.to_keyhash());

    txBody.set_required_signers(requiredSigners);

    const tx = CardanoWasm.Transaction.new(
      txBody,
      CardanoWasm.TransactionWitnessSet.from_bytes(transactionWitnessSet.to_bytes()),
    );

    const unsignHex = bytesToHex(tx.to_bytes());
    let txVkeyWitnesses = await cardanoApi.signTx(unsignHex, true);
    txVkeyWitnesses = CardanoWasm.TransactionWitnessSet.from_bytes(Buffer.from(txVkeyWitnesses, 'hex'));

    transactionWitnessSet.set_vkeys(txVkeyWitnesses.vkeys());

    const signedTx = CardanoWasm.Transaction.new(tx.body(), transactionWitnessSet);

    const submittedTxHash = await cardanoApi.submitTx(
      Buffer.from(signedTx.to_bytes(), 'utf8' as unknown as any).toString('hex'),
    );
    console.log(submittedTxHash);
    return submittedTxHash;
  } catch (e) {
    console.log('e', e);
    return null;
  }
};

export const checkCollateral = async (amount: any) => {
  const hexCollateralUtxos = await window.cardano.getCollateral(COLLATERAL_NAMI_AMOUNT);
  if (isEmpty(hexCollateralUtxos)) {
    showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E154', {
      originMessage: true,
      amount: amount / 10 ** TOKEN_ADA_DECIMAL,
    });
    return false;
  }
  return true;
};
