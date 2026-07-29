import Link from "next/link";

export function Header() {
  return (
    <header className="w-full py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <svg
            className="h-7 w-7 text-primary transition-transform group-hover:scale-105"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
            />
          </svg>
          <span className="text-xl font-semibold text-foreground">
            NapCalc
          </span>
        </Link>

        <a
          href="#calculator"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip to calculator
        </a>
      </div>
    </header>
  );
}