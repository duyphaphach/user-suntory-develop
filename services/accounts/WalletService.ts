import BaseWalletService from 'services/accounts/BaseWalletService';

let instance: any;
export default class WalletService extends BaseWalletService {
  constructor(props?: any) {
    super(props);
  }

  getInstance = () => {
    if (instance == null) {
      instance = new WalletService();
      instance.constructor = null;
    }
    return instance;
  };
}
