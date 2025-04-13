const KEY_JOIN_METADATA = '-keyWith-';

export const getIdFromVal = (traitType: string, displayType: string, value: string) => {
  return [traitType, displayType, value].join(KEY_JOIN_METADATA);
};

export const getValFromId = (id: string) => {
  const valSplit = id.split(KEY_JOIN_METADATA);
  return {
    trait_type: valSplit[0],
    display_type: valSplit[1],
    value: valSplit[2],
  };
};

export const hideLowerCasePropsVal = (propValues: any[]) => {
  const propValuesTree: any = {};

  for (const propValue of propValues) {
    const { value, totalNft } = propValue;
    const valueLowerCase = value?.toString()?.toLowerCase();
    if (!propValuesTree[valueLowerCase]) {
      propValuesTree[valueLowerCase] = {
        value,
        totalNft,
      };
    } else {
      propValuesTree[valueLowerCase].totalNft = propValuesTree[valueLowerCase].totalNft + totalNft;
    }
  }
  return Object.values(propValuesTree);
};
