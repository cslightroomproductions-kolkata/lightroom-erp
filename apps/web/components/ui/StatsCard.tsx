interface Props {
  title: string;
  value: string | number;
  color?: string;
}

export default function StatsCard({
  title,
  value,
  color = "text-blue-600",
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h2 className={`mt-2 text-3xl font-bold ${color}`}>
        {value}
      </h2>

    </div>
  );
}