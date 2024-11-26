export const formatLocation = (
  country: string | null = null,
  region: string | null = null,
  city: string | null = null,
) => {
  return `${country ? country : ''}${region ? ', ' + region : ''}${
    city ? ', ' + city : ''
  }`;
};
