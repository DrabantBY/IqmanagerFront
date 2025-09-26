export const checkImageExt = (value: unknown) =>
  typeof value === 'string' &&
  /\.(jpe?g|png|svg|gif|webp|heic|avif)$/i.test(value);
