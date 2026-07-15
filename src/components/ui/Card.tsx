import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: Props) {
  return (
    <div
      className={clsx(
        "rounded-xl border border-line bg-surface p-5 shadow-card",
        className
      )}
    >
      {children}
    </div>
  );
}
