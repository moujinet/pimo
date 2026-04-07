interface StatisticValueProps {
  label: string;
  value: string;
}

export function StatisticValue({ label, value }: StatisticValueProps) {
  return (
    <dl className="flex flex-col items-start">
      <dt className="font-brand font-bold text-2xl">{value}</dt>
      <dd className="text-xs opacity-25">{label}</dd>
    </dl>
  );
}
