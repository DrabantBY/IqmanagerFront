export const toReadableNumber = (n: string | number) => {
  let string = n.toString();
  return string.replace(/(.)(?=(\d{3})+$)/g, "$1 ");
};
