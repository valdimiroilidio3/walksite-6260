export function Logo({ className = "h-7" }: { className?: string }) {
  return (
    <img
      src="/images/brand/walk-logo.png"
      alt="WALK"
      className={`${className} w-auto select-none`}
      draggable={false}
    />
  );
}
