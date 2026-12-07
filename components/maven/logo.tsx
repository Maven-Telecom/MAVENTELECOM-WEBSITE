export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <rect width="24" height="24" rx="5" className="fill-foreground" />
        <path
          d="M6 17V7l6 6 6-6v10"
          className="fill-none stroke-background"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-base font-semibold tracking-tight">
        Maven <span className="font-normal text-muted-foreground">Telecom</span>
      </span>
    </span>
  )
}
