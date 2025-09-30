export const getCurrentMins = (time?: string) => {
  if (time === undefined) return;

  const timestamp = Number(time);

  if (Number.isNaN(timestamp)) return;

  const date = new Date(timestamp);
  return date.getHours() * 60 + date.getMinutes();
};
