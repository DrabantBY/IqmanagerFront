export const toReadableNumber = (n?: string | number) => {
  const string = n?.toString();
  return string?.replace(/(.)(?=(\d{3})+$)/g, '$1 ');
};
