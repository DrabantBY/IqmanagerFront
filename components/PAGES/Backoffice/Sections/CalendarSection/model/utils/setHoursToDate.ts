export const setHours = (
  timestamp: number,
  timeStart: string,
  timeEnd: string,
  typeDate: string,
) => {
  const itemDate = new Date(timestamp);
  const timeStartHours = Number(
    timeStart.split(':')[0].startsWith('0')
      ? timeStart.split(':')[0].replace('0', '')
      : timeStart.split(':')[0],
  );
  const timeStartMinutes = Number(
    timeStart.split(':')[1].startsWith('0')
      ? timeStart.split(':')[1].replace('0', '')
      : timeStart.split(':')[1],
  );

  const timeEndHours = Number(
    timeEnd.split(':')[0].startsWith('0')
      ? timeEnd.split(':')[0].replace('0', '')
      : timeEnd.split(':')[0],
  );

  const timeEndMinutes = Number(
    timeEnd.split(':')[1].startsWith('0')
      ? timeEnd.split(':')[1].replace('0', '')
      : timeEnd.split(':')[1],
  );

  if (typeDate === 'begin') {
    itemDate.setHours(timeStartHours, timeStartMinutes, 0, 0);
  } else if (typeDate === 'end') {
    itemDate.setHours(timeEndHours, timeEndMinutes, 0, 0);
  }
  return itemDate.toISOString();
};
