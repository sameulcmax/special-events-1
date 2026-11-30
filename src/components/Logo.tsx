export default function Logo({
  compact = false,
}: {
  variant?: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <img
      src="/logo.png"
      alt="Special Events Channel"
      className={`block w-auto object-contain ${
        compact ? "h-11 max-w-[220px]" : "h-16 max-w-[300px] sm:h-20 sm:max-w-[360px]"
      }`}
    />
  );
}
