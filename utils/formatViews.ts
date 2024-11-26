export const formatViews = (n: number) => {
  if (n <= 0) {
    return '0 просмотров';
  }
  // 1 просмотр
  // 2, 3, 4 просмотра
  // 0, 5,6,7,8,9 просмотров
  const lastDigit = n % 10;
  switch (lastDigit) {
    case 1:
      return `${n} просмотр`;
    case 2:
      return `${n} просмотра`;
    case 3:
      return `${n} просмотра`;
    case 4:
      return `${n} просмотра`;
    case 5:
      return `${n} просмотров`;
    case 6:
      return `${n} просмотров`;
    case 7:
      return `${n} просмотров`;
    case 8:
      return `${n} просмотров`;
    case 9:
      return `${n} просмотров`;
    case 0:
      return `${n} просмотров`;
    default:
      return '';
  }
};
