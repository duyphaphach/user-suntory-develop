import { CURRENT_WALLET, TYPE_OF_ANT_DESIGN } from '@common//constant';
import showMessage from '@components//Message';
import { APP_NETWORKS_SUPPORT } from 'connectors';

export const requestSupportNetwork = async (walletName: string, chainId?: number) => {
  const isSupportChangeNetwork = walletName === CURRENT_WALLET.METAMASK;
  const provider = isSupportChangeNetwork ? (window as any).ethereum : null;
  if (provider) {
    try {
      const networkInfo = APP_NETWORKS_SUPPORT[Number(chainId)];
      if (isSupportChangeNetwork && networkInfo) {
        try {
          await provider.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: networkInfo.details?.chainId }],
          });
        } catch (error: any) {
          //Reject metamask
          if (error.code === 4001) {
            return;
          }

          // This error code indicates that the chain has not been added to MetaMask.
          if (error.code === 4902) {
            try {
              await provider.request({
                method: 'wallet_addEthereumChain',
                params: [
                  {
                    ...(networkInfo.details || {}),
                  },
                ],
              });
            } catch (addError) {
              showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E35');
            }
          } else if (error.code === -32002) {
          } else {
            showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E35');
          }
        }
      }
    } catch (e) {
      showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E35');
    }
  } else {
    showMessage(TYPE_OF_ANT_DESIGN.ERROR, 'message.E35');
  }
};
