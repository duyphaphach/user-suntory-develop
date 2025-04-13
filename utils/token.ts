export const checkCurrencyValid = ({
  currencyKey,
  listCoinActive,
  isUnlockTokenCustomize,
}: {
  currencyKey: string;
  listCoinActive: any;
  isUnlockTokenCustomize: boolean;
}) => {
  if (!currencyKey) {
    return false;
  }
  const foundData = (listCoinActive || []).find((item: any) => item.key === currencyKey);
  if (!foundData && !isUnlockTokenCustomize) {
    // case deactive token and not unlock feature customize token
    return false;
  }
  return true;
};
