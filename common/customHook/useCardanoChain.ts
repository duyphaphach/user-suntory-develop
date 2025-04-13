import { useEffect } from 'react';
import { selectAccountCardano, selectAuthenToken, selectChainIdCardano } from 'redux/home/selector';
import { setAccountCardano, setChainIdCardano } from 'redux/home/slice';
import { selectIsCardanoChain } from 'redux/preference/selector';
import { getNamiService, getNetworkTypeFromRealChain } from 'utils/cardano';
import { useAppDispatch, useAppSelector } from './store';

const useCardanoChain = (autoConnect = true) => {
  const dispatch = useAppDispatch();
  const account = useAppSelector(selectAccountCardano);
  const chainId = useAppSelector(selectChainIdCardano);

  const setAccount = (newAddr?: string) => {
    dispatch(setAccountCardano({ address: newAddr }));
  };

  const setChainId = (newChain?: string | number) => {
    dispatch(setChainIdCardano({ chainIdCardano: newChain }));
  };

  const isCardanoChain = useAppSelector(selectIsCardanoChain);
  const token = useAppSelector(selectAuthenToken);

  useEffect(() => {
    const updateAccount = (namiService: any) => async (addresses: any) => {
      const addressBench = namiService.getAddressBench(addresses[0]);
      setAccount(addressBench);
    };
    const updateChain = (realChainFromNami: number) => {
      const newChain = getNetworkTypeFromRealChain(realChainFromNami);
      setChainId(newChain);
    };
    if (isCardanoChain) {
      const checkNamiChain = async () => {
        try {
          const namiService = await getNamiService();
          await namiService.isEnabled();
          if (autoConnect && token) {
            await namiService.enable();
          }
          const chainIdNami = await namiService.getNetworkId();
          const address = await namiService.getAddress();
          setAccount(address);
          setChainId(chainIdNami);
          namiService.NamiEnabled.experimental.on('accountChange', updateAccount(namiService));
          namiService.NamiEnabled.experimental.on('networkChange', updateChain);
        } catch (e) {
          console.log('e', e);
        }
      };
      checkNamiChain();
    }
    return () => {
      if (isCardanoChain) {
        // const namiService = await getNamiService();
        // namiService.NamiEnabled.experimental.off('accountChange', updateAccount(namiService));
      }
    };
  }, []);
  return {
    account,
    chainId,
  };
};

export default useCardanoChain;
