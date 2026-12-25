/** The stack seen from the front: three sheets that make three Vs. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 32"
      fill="none"
      strokeWidth="4"
      className={className}
      aria-hidden="true"
    >
      <path stroke="var(--layer-frontend)" d="M2 3 15 11 28 3" />
      <path stroke="var(--layer-backend)" d="M2 12 15 20 28 12" />
      <path stroke="var(--layer-tools)" d="M2 21 15 29 28 21" />
    </svg>
  );
}
