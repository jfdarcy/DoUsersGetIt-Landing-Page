type ProductIconProps = {
  slug: string;
  className?: string;
};

export default function ProductIcon({ slug, className = "h-5 w-5 shrink-0" }: ProductIconProps) {
  switch (slug) {
    case "five-second-test":
      return (
        <svg
          width="20"
          height="20"
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "card-sort":
      return (
        <svg
          width="20"
          height="20"
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="6" height="8" rx="1" />
          <rect x="14" y="4" width="6" height="8" rx="1" />
          <rect x="9" y="14" width="6" height="6" rx="1" />
        </svg>
      );
    case "first-click-test":
      return (
        <svg
          width="20"
          height="20"
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path
            d="M5 3l3 14 2.5-5.5L16 9 5 3z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M16 9h5v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "heuristic-review":
      return (
        <svg
          width="20"
          height="20"
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}
