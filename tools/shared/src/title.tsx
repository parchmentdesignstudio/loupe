// Parchment’s mark at 16px, from packages/ui/preview/logo.tsx, until Loupe publishes it
const curl = 'M13,6 L13,7 L7,7 L7,13 L6.06579,13 L6,15 L6.86091,15 C7.59026,15 8.28973,14.71027 8.80546,14.19454 L13.19454,9.80546 C13.71027,9.28973 14,8.59026 14,7.86091 L14,6 L13,6 Z'
const page = 'M5.2,1 L10.8,1 C11.92011,1 12.48016,1 12.90798,1.21799 C13.28431,1.40973 13.59027,1.71569 13.78201,2.09202 C14,2.51984 14,3.07989 14,4.2 L14,5.8 C14,6.92011 14,7.48016 13.78201,7.90798 C13.50391,8.4538 12.991,8.84206 12.39018,8.96157 C12.19698,9 11.96466,9 11.5,9 C11.03558,9 10.80337,9 10.60842,9.02567 C9.26222,9.2029 8.2029,10.26222 8.02567,11.60842 C8,11.80337 8,12.03558 8,12.5 C8,12.96466 8,13.19698 7.96157,13.39018 C7.83126,14.04531 7.38249,14.59214 6.76537,14.84776 C6.39782,15 5.93188,15 5,15 C4.06812,15 3.60218,15 3.23463,14.84776 C2.79468,14.66552 2.43418,14.33228 2.21799,13.90798 C2,13.48016 2,12.92011 2,11.8 L2,4.2 C2,3.07989 2,2.51984 2.21799,2.09202 C2.40973,1.71569 2.71569,1.40973 3.09202,1.21799 C3.51984,1 4.07989,1 5.2,1 Z'

/** The mark in the text colour, its curl at 24%, named for screen readers */
export function ParchmentMark() {
  return (
    <>
      <svg aria-hidden="true" width={16} height={16} viewBox="0 0 16 16" className="shrink-0">
        <path d={curl} fill="currentColor" opacity={0.24} />
        <path d={page} fill="currentColor" />
      </svg>
      <span className="sr-only">Parchment</span>
    </>
  )
}

/** A tool’s name after Parchment’s mark, as mark / Device */
export function ToolTitle({ name }: { name: string }) {
  return (
    <h1 className="flex items-center gap-1.5 font-medium">
      <ParchmentMark />
      <span aria-hidden="true" className="text-muted">
        /
      </span>
      {name}
    </h1>
  )
}
