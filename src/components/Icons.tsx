import type { IconName } from "@/lib/services";
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const paths: Record<IconName, React.ReactNode> = {
  nurse: (
    <>
      <path d="M9 11.5c0-4 3.1-6.5 7-6.5s7 2.5 7 6.5" />
      <path d="M8 11.5h16" />
      <path d="M16 7.2v2.6M14.7 8.5h2.6" />
      <path d="M10.5 13.5a5.5 5.5 0 0 0 11 0" />
      <path d="M6.5 27c.8-4.6 4.6-7.5 9.5-7.5s8.7 2.9 9.5 7.5" />
      <path d="M13 20l3 3.5 3-3.5" />
    </>
  ),
  attendant: (
    <>
      <circle cx="11" cy="8" r="3" />
      <path d="M5 26v-6.5A5 5 0 0 1 10 14.5h2" />
      <path d="M14.5 17.5h9.5a3 3 0 0 1 3 3V26" />
      <path d="M3.5 26h25" />
      <circle cx="21" cy="12.5" r="2.4" />
      <path d="M12 14.5l3.3 3h1" />
    </>
  ),
  elder: (
    <>
      <circle cx="14" cy="6.5" r="3" />
      <path d="M14 10.5v8l-3 8.5" />
      <path d="M14 18.5l3.5 8.5" />
      <path d="M14 13l-4 4" />
      <path d="M14 13l5 2.5" />
      <path d="M22 13v14" />
      <path d="M19 15.5c0-1.7 1.3-2.5 3-2.5" />
    </>
  ),
  icu: (
    <>
      <rect x="4" y="5" width="18" height="13" rx="2" />
      <path d="M7 12h3l1.5-3 2.5 6 1.5-3H19" />
      <path d="M13 18v3" />
      <path d="M3 26h26" />
      <path d="M5 26v-3h22v3" />
      <path d="M26 7v8M22 11h8" />
    </>
  ),
  physio: (
    <>
      <circle cx="19" cy="6" r="2.6" />
      <path d="M12 13l5-3 3 3.5 4 1" />
      <path d="M17 10l-2 8 4.5 3.5L19 28" />
      <path d="M15 18l-5 3-3.5 6" />
      <path d="M4 10h4M6 8v4" />
    </>
  ),
  equipment: (
    <>
      <rect x="9" y="4" width="11" height="20" rx="3" />
      <path d="M12 9h5M12 13h5" />
      <circle cx="14.5" cy="18.5" r="2" />
      <path d="M11 24v3M18 24v3" />
      <path d="M20 10h3a3 3 0 0 1 3 3v3a3 3 0 0 0 3 3" />
    </>
  ),
  baby: (
    <>
      <circle cx="16" cy="13" r="7.5" />
      <path d="M13.2 12.3h.01M18.8 12.3h.01" strokeWidth="2.6" />
      <path d="M13.5 16c1.4 1.2 3.6 1.2 5 0" />
      <path d="M16 5.5c-1.4 0-2.2.9-2.2 1.9" />
      <path d="M9 26.5c1.5-2.5 4-3.8 7-3.8s5.5 1.3 7 3.8" />
    </>
  ),
  lab: (
    <>
      <path d="M12 4h8" />
      <path d="M13.5 4v8.5L7.3 23.7A2.8 2.8 0 0 0 9.8 28h12.4a2.8 2.8 0 0 0 2.5-4.3L18.5 12.5V4" />
      <path d="M10 19h12" />
      <circle cx="14" cy="23" r=".8" fill="currentColor" />
      <circle cx="18.5" cy="22" r=".8" fill="currentColor" />
    </>
  ),
  emergency: (
    <>
      <path d="M16 4v3M6.5 8l2 2M25.5 8l-2 2" />
      <path d="M9 22v-5a7 7 0 0 1 14 0v5" />
      <path d="M6 22h20v4H6z" />
      <path d="M16 14v5M13.5 16.5h5" />
    </>
  ),
  wound: (
    <>
      <rect x="5" y="11" width="22" height="10" rx="5" transform="rotate(-35 16 16)" />
      <rect x="12" y="12" width="8" height="8" rx="1.5" transform="rotate(-35 16 16)" />
      <circle cx="15" cy="15" r=".7" fill="currentColor" />
      <circle cx="17.2" cy="16.8" r=".7" fill="currentColor" />
    </>
  ),
  drip: (
    <>
      <path d="M10 4h8v9a4 4 0 0 1-8 0z" />
      <path d="M10 8h8" />
      <path d="M14 17v3" />
      <path d="M14 23v.5" />
      <path d="M14 20c0 4 2 7 6.5 7H26" />
      <path d="M22 4v3M22 10v.5" />
    </>
  ),
  tube: (
    <>
      <path d="M8.5 13.5c0-4.7 3.5-8.5 8-8.5 4.4 0 7.5 3.3 7.5 7.6 0 2.4-1 3.9-1 5.9v2.5" />
      <path d="M8.5 13.5L6.5 17h2.5" />
      <path d="M11 22c1.3 1.6 3.3 2.5 5.5 2.5" />
      <path d="M13 12.5c2.5 0 3 2 3 4.5v11" />
      <circle cx="17.5" cy="11" r=".8" fill="currentColor" />
    </>
  ),
  stoma: (
    <>
      <path d="M9 7h14a2 2 0 0 1 2 2v12a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8V9a2 2 0 0 1 2-2z" />
      <circle cx="16" cy="14" r="3.5" />
      <circle cx="16" cy="14" r="1" fill="currentColor" />
      <path d="M11 23h10" />
    </>
  ),
};

export function ServiceIcon({ name, ...props }: P & { name: IconName }) {
  return (
    <svg {...base} {...props}>
      {paths[name]}
    </svg>
  );
}

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.85 9.85 0 0 0-2.91-7.01Zm-7.01 15.24h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06a6.76 6.76 0 0 1-1.99-1.23 7.46 7.46 0 0 1-1.38-1.71c-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function PhoneIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function ArrowIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PinIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function CheckIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ClockIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}
