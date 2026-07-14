"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function BookingSearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="w-full md:w-80">
      <input
        type="text"
        placeholder="Search client, venue, event..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
      />
    </div>
  );
}