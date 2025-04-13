import * as biconomyMexa from '@biconomy/mexa';
import { TYPE_OF_ANT_DESIGN } from '@common//constant';
import showMessage from '@components//Message';

let instance: any;
export default class BiconomyService {
  getInstance = (newApiKey: string, library: any) => {
    if (instance == null) {
      instance = new biconomyMexa.Biconomy(library.provider, {
        apiKey: newApiKey,
        debug: false,
      });
      instance
        .onEvent(instance.READY, () => {
          // handle action when biconomy init success
        })
        .onEvent(instance.ERROR, (error: any, message: any) => {
          // Handle error while initializing mexa
          showMessage(TYPE_OF_ANT_DESIGN.ERROR, error.message);
        });
    }
    return instance;
  };
}
