import useCountUp from "@/hooks/useCountUp";

export default function AnimatedNumber({
  value,
  format = (n) => Math.round(n).toLocaleString(),
}) {
  const current = useCountUp(value);
  return <span className="tabular-nums">{format(current)}</span>;
}
