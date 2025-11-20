import dayjs from "dayjs";

export function groupHistoryByDate(data) {
  return data.reduce((acc, item) => {
    const dateKey = dayjs(item.date).format("YYYY-MM-DD");
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(item);
    return acc;
  }, {});
}
