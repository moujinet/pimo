import { ClassValue } from "clsx";
import { useMemo } from "react";
import { cn } from "~/lib/utils";

type HeatmapRawData = Array<{
  date: string;
  count: number;
}>;

type HeatMapData = Array<{
  date: string;
  count: number;
  heat: number;
  level: number;
}>;

interface HeatmapProps {
  data: HeatmapRawData;
  startDate: Date;
  endDate: Date;
  className?: ClassValue;
}

function processData(rawData: HeatmapRawData, startDate: Date, endDate: Date): HeatMapData {
  const maxCount = Math.max(...rawData.map((d) => d.count), 0);
  const dataMap = new Map(rawData.map((d) => [d.date.slice(0, 10), d.count]));

  const fullData: HeatMapData = [];
  const current = new Date(startDate);

  // oxlint-disable-next-line no-unmodified-loop-condition
  while (current <= endDate) {
    const dateString = current.toISOString().slice(0, 10);
    const count = dataMap.get(dateString) ?? 0;

    fullData.push({
      date: dateString,
      count,
      heat: maxCount > 0 ? count / maxCount : 0,
      level: getLevel(count, maxCount),
    });

    current.setDate(current.getDate() + 1);
  }
  return fullData;
}

function getLevel(count: number, max: number) {
  if (count === 0) return 0;
  const ratio = count / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

export function Heatmap({ data, startDate, endDate, className }: HeatmapProps) {
  if (startDate > endDate) {
    throw new Error("Heatmap startDate must be greater than endDate.");
  }

  const scales = ["bg-primary/10", "bg-primary/25", "bg-primary/50", "bg-primary/75", "bg-primary"];

  const processed = useMemo(
    () => processData(data, startDate, endDate),
    [data, startDate, endDate],
  );

  return (
    <div className={cn("grid grid-cols-12 gap-1", className)}>
      {processed.map((day) => {
        return <div key={day.date} className={cn(scales[day.level], "size-4 rounded-sm")} />;
      })}
    </div>
  );
}
