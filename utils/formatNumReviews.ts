export const formatNumReviews = (n: number) => {
  if (n <= 0) {
    return '0 отзывов';
  }
  // 1 отзыв
  // 2, 3, 4 отзыва
  // 0, 5,6,7,8,9 отзывов
  const lastDigit = n % 10;
  switch (lastDigit) {
    case 1:
      return `${n} отзыв`;
    case 2:
      return `${n} отзыва`;
    case 3:
      return `${n} отзыва`;
    case 4:
      return `${n} отзыва`;
    case 5:
      return `${n} отзывов`;
    case 6:
      return `${n} отзывов`;
    case 7:
      return `${n} отзывов`;
    case 8:
      return `${n} отзывов`;
    case 9:
      return `${n} отзывов`;
    case 0:
      return `${n} отзывов`;
    default:
      return '';
  }
};
