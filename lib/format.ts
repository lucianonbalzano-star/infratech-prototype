export const formatWatts = (watts: number) => `${watts.toLocaleString("en-US")}W`;

export const formatRange = (watts: number[]) => {
  const min = Math.min(...watts);
  const max = Math.max(...watts);
  return min === max ? formatWatts(min) : `${formatWatts(min)}–${formatWatts(max)}`;
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
