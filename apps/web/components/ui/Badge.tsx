import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  color?: "green" | "blue" | "yellow" | "red" | "gray";
}

export default function Badge({
  children,
  color = "blue",
}: Props) {
  return (
    <span
      className={clsx(
        "rounded-full px-3 py-1 text-xs font-semibold",
        {
          "bg-blue-100 text-blue-700": color === "blue",
          "bg-green-100 text-green-700": color === "green",
          "bg-yellow-100 text-yellow-700": color === "yellow",
          "bg-red-100 text-red-700": color === "red",
          "bg-slate-200 text-slate-700": color === "gray",
        }
      )}
    >
      {children}
    </span>
  );
}