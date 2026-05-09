import { useId } from "react";

export function GhostMark({ className }: { className?: string }) {
  const gid = useId().replace(/:/g, "");
  const gradientId = `gc-ghost-${gid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5fe9b5" />
          <stop offset="100%" stopColor="#3ecf8e" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill={`url(#${gradientId})`} opacity="0.15" />
      <path
        fill={`url(#${gradientId})`}
        d="M60 24c-14 0-26 10-28 24-.6 4-.8 8-.6 12 0 8 2 15 6 21 2 3 5 6 9 8 4 2 9 3 14 3l20-2c5-1 9-3 12-6 6-6 9-14 9-23 0-18-14-32-32-32Zm-18 44c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7Zm36 0c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7Z"
      />
      <path
        fill="#042018"
        d="M46 66c0 3 2 5 5 5s5-2 5-5-2-5-5-5-5 2-5 5Zm18 0c0 3 2 5 5 5s5-2 5-5-2-5-5-5-5 2-5 5Z"
        opacity="0.85"
      />
    </svg>
  );
}
