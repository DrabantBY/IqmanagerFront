export const checkVideoExt = (value: unknown) =>
  typeof value === 'string' && /\.(mp4|avi|mkv|mov|webm|ogg|ogv)$/i.test(value);
