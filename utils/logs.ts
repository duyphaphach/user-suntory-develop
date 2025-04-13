export const logDataDev = (name?: string, data?: any) => {
  if (process.env.NEXT_PUBLIC_IS_DEV) {
    console.log(`----${name}----`, data);
  }
};
