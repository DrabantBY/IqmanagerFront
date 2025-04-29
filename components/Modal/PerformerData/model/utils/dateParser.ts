export const dateParser = (date: string) => {
  if (date) {
    const newDate = new Date(date);
    const parcedDate = newDate.toLocaleDateString();
    return parcedDate;
  }
};
