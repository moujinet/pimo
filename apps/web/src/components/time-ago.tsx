import { formatDistanceToNow } from "date-fns/formatDistanceToNow";

export function TimeAgo({ date }: { date: Date }) {
  const label = formatDistanceToNow(date, { addSuffix: true });
  return <time title={new Date(date).toISOString()}>{label}</time>;
}
