// @flow
import { Buffer } from 'buffer';
import LoaderNami from 'services/NamiWalletService/loaderNami';
import BigNumber from 'bignumber.js';

export function bytesToHex(bytes: any) {
  return Buffer.from(bytes).toString('hex');
}

export function hexToBytes(hex: any) {
  return Buffer.from(hex, 'hex');
}

export function addrToPubKeyHash(bech32Addr: any) {
  const CardanoWasm = LoaderNami.Cardano;
  const pkh = CardanoWasm.BaseAddress.from_address(CardanoWasm.Address.from_bech32(bech32Addr))
    .payment_cred()
    .to_keyhash();
  return bytesToHex(pkh.to_bytes());
}

export function getTxBuilder() {
  const CardanoWasm = LoaderNami.Cardano;
  return CardanoWasm.TransactionBuilder.new(
    CardanoWasm.TransactionBuilderConfigBuilder.new()
      // all of these are taken from the mainnet genesis settings
      // linear fee parameters (a*size + b)
      .fee_algo(CardanoWasm.LinearFee.new(CardanoWasm.BigNum.from_str('44'), CardanoWasm.BigNum.from_str('155381')))
      .coins_per_utxo_word(CardanoWasm.BigNum.from_str('34482'))
      .pool_deposit(CardanoWasm.BigNum.from_str('500000000'))
      .key_deposit(CardanoWasm.BigNum.from_str('2000000'))
      .ex_unit_prices(
        CardanoWasm.ExUnitPrices.new(
          CardanoWasm.UnitInterval.new(CardanoWasm.BigNum.from_str('721'), CardanoWasm.BigNum.from_str('10000000')),
          CardanoWasm.UnitInterval.new(CardanoWasm.BigNum.from_str('577'), CardanoWasm.BigNum.from_str('10000')),
        ),
      )
      .max_value_size(5000)
      .max_tx_size(16384)
      .build(),
  );
}

export function getTtl() {
  const fullConfigDev = [
    {
      StartAt: 0,
      ChainNetworkId: '0',
      ByronNetworkId: 1,
      GenesisDate: '1654041600000',
      SlotsPerEpoch: 21600,
      SlotDuration: 20,
    },
    {
      StartAt: 74,
      SlotsPerEpoch: 432000,
      SlotDuration: 1,
      PerEpochPercentageReward: 69344,
      LinearFee: {
        coefficient: '44',
        constant: '155381',
      },
      MinimumUtxoVal: '1000000',
      PoolDeposit: '500000000',
      KeyDeposit: '2000000',
    },
  ];
  // mainnet:
  const fullConfigMain = [
    {
      StartAt: 0,
      ChainNetworkId: '1',
      ByronNetworkId: 764824073,
      GenesisDate: '1506203091000',
      SlotsPerEpoch: 21600,
      SlotDuration: 20,
    },
    {
      StartAt: 208,
      SlotsPerEpoch: 432000,
      SlotDuration: 1,
      PerEpochPercentageReward: 69344,
      LinearFee: {
        coefficient: '44',
        constant: '155381',
      },
      MinimumUtxoVal: '1000000',
      PoolDeposit: '500000000',
      KeyDeposit: '2000000',
    },
  ];
  const fullConfig = process.env.NEXT_PUBLIC_IS_DEV ? fullConfigDev : fullConfigMain;
  const defaultTtlOffset = 7200;
  const timeToSlot = genTimeToSlot(fullConfig);
  const absSlotNumber = new BigNumber(
    timeToSlot({
      time: new Date(),
    }).slot,
  );

  return absSlotNumber.plus(defaultTtlOffset).toNumber();
}

function genTimeToSlot(
  config: string | any[] /*: $ReadOnlyArray<$ReadOnly<{
    StartAt?: number,
    GenesisDate?: string,
    SlotsPerEpoch?: number,
    SlotDuration?: number,
    ...,
  }>>*/,
) /*: TimeToAbsoluteSlotFunc */ {
  return (request: { time: { getTime: () => number } } /*: TimeToAbsoluteSlotRequest*/) => {
    const { GenesisDate } = config[0];
    if (GenesisDate == null) throw new Error(`${'genTimeToSlot'} missing genesis params`);
    let SlotDuration = config[0].SlotDuration;
    let SlotsPerEpoch = config[0].SlotsPerEpoch;
    let timeLeftToTip = request.time.getTime() - new Date(Number.parseInt(GenesisDate, 10)).getTime();
    let slotCount = 0;

    // for pairs of config changes (x, x+1), get the time between these pairs
    for (let i = 0; i < config.length - 1; i++) {
      const start = config[i].StartAt;
      if (start === undefined) {
        throw new Error(`${'genTimeToSlot'} missing start`);
      }
      const end = config[i + 1].StartAt;
      if (end === undefined) {
        throw new Error(`${'genTimeToSlot'} missing end`);
      }
      const numEpochs = end - start;

      if (SlotDuration == null || SlotsPerEpoch == null) throw new Error(`${'genTimeToSlot'} missing params`);

      // queried time is before the next protocol parameter choice
      if (timeLeftToTip < SlotsPerEpoch * SlotDuration * 1000 * numEpochs) {
        break;
      }
      slotCount += SlotsPerEpoch * numEpochs;
      timeLeftToTip -= SlotsPerEpoch * SlotDuration * 1000 * numEpochs;

      if (config[i + 1].SlotDuration !== undefined) {
        SlotDuration = config[i + 1].SlotDuration;
      }
      if (config[i + 1].SlotsPerEpoch !== undefined) {
        SlotsPerEpoch = config[i + 1].SlotsPerEpoch;
      }
    }

    if (SlotDuration == null || SlotsPerEpoch == null) throw new Error(`${'genTimeToSlot'} missing params`);

    // find how many slots since the last update
    const secondsSinceLastUpdate = timeLeftToTip / 1000;
    slotCount += Math.floor(secondsSinceLastUpdate / SlotDuration);

    const msIntoSlot = timeLeftToTip % 1000;
    const secondsIntoSlot = secondsSinceLastUpdate % SlotDuration;
    return {
      slot: slotCount,
      msIntoSlot: 1000 * secondsIntoSlot + msIntoSlot,
    };
  };
}

export function utxoJSONToTransactionInput(utxo: {
  amount: any;
  tx_hash: WithImplicitCoercion<string> | { [Symbol.toPrimitive](hint: 'string'): string };
  tx_index: any;
}) {
  const CardanoWasm = LoaderNami.Cardano;
  const utxoValue = CardanoWasm.Value.new(CardanoWasm.BigNum.from_str(utxo.amount));

  const NFTMultiAsset = CardanoWasm.MultiAsset.new();

  // for (let i = 0; i < utxo.assets.length; i++) {
  //   const NFTAsset = CardanoWasm.Assets.new();
  //   NFTAsset.insert(
  //     CardanoWasm.AssetName.new(Buffer.from(utxo.assets[i].name, 'hex')),
  //     CardanoWasm.BigNum.from_str(utxo.assets[i].amount),
  //   );
  //   NFTMultiAsset.insert(CardanoWasm.ScriptHash.from_bytes(Buffer.from(utxo.assets[i].policyId, 'hex')), NFTAsset);
  // }
  // utxoValue.set_multiasset(NFTMultiAsset);

  return {
    tx: CardanoWasm.TransactionInput.new(
      CardanoWasm.TransactionHash.from_bytes(Buffer.from(utxo.tx_hash, 'hex')),
      utxo.tx_index,
    ),
    value: utxoValue,
  };
}

export async function mint(cardanoApi: {
  getUtxos: () => any;
  signTx: (arg0: any) => any;
  submitTx: (arg0: any) => any;
}) {
  try {
    const NFTIndex = 1;
    const CardanoWasm = LoaderNami.Cardano;
    const changeAddress = await window.cardano.getChangeAddress();
    const wasmChangeAddress = CardanoWasm.Address.from_bytes(hexToBytes(changeAddress));
    const txBuilder = getTxBuilder();

    const baseAddress = CardanoWasm.BaseAddress.from_address(wasmChangeAddress);
    const scriptPubKey = CardanoWasm.ScriptPubkey.new(baseAddress.payment_cred().to_keyhash());
    const pubKeyScript = CardanoWasm.NativeScript.new_script_pubkey(scriptPubKey);
    const policyScripts = CardanoWasm.NativeScripts.new();
    policyScripts.add(pubKeyScript);
    let outputBuilder = CardanoWasm.TransactionOutputBuilder.new();
    outputBuilder = outputBuilder.with_address(wasmChangeAddress);
    const assetName: Uint8Array = Uint8Array.from(Buffer.from('NFT' + NFTIndex.toString(), 'utf8'));
    txBuilder.add_mint_asset_and_output_min_required_coin(
      pubKeyScript,
      CardanoWasm.AssetName.new(assetName),
      CardanoWasm.Int.new_i32(1),
      outputBuilder.next(),
    );
    const valueFilter = CardanoWasm.Value.new(CardanoWasm.BigNum.from_str('5000000'));
    //Add inputs
    const utxos = CardanoWasm.TransactionUnspentOutputs.new();
    // const outputs = await cardanoApi.getUtxos(valueFilter);
    const outputs = (await cardanoApi.getUtxos()).map((utxo: any) =>
      CardanoWasm.TransactionUnspentOutput.from_bytes(Buffer.from(utxo, 'hex')),
    );

    outputs.forEach((utxo: any) => utxos.add(utxo));

    txBuilder.add_inputs_from(utxos, 3);

    txBuilder.add_change_if_needed(wasmChangeAddress);
    const toBeSignedTx = txBuilder.build_tx();
    const witnessSet = await cardanoApi.signTx(toBeSignedTx);

    witnessSet.set_native_scripts(policyScripts);

    const submitTx = CardanoWasm.Transaction.new(toBeSignedTx.body(), witnessSet, undefined);
    console.log('submitTx', submitTx);
    const res = await cardanoApi.submitTx(submitTx);
    console.log('res', res);
  } catch (e) {
    console.log('e', e);
  }
}
