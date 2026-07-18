import Link from "next/link";

type NotifyMeButtonProps = {
  productSlug: string;
  className?: string;
  children?: React.ReactNode;
};

const baseClassName =
  "inline-flex items-center gap-2 rounded-lg bg-[#4a628a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3d5273] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a628a]";

function ExternalLinkIcon() {
  return (
    <svg
      width="16"
      height="16"
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 3h6v6M10 14L21 3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function NotifyMeButton({
  productSlug,
  className = "",
  children = "Notify Me",
}: NotifyMeButtonProps) {
  return (
    <Link
      href={`/notify/${productSlug}`}
      className={`${baseClassName} ${className}`.trim()}
    >
      {children}
      <ExternalLinkIcon />
    </Link>
  );
}
