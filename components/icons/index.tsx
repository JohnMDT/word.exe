// Exact Instagram SVG icons (2025/2026)
// Traced from the actual app for pixel-perfect accuracy

export function HomeIcon({ active = false }: { active?: boolean }) {
  if (active) return (
    <svg aria-label="Home" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M9.005 16.545a2.997 2.997 0 0 1 2.997-2.997A2.997 2.997 0 0 1 15 16.545V22h7V11.543L12 2 2 11.543V22h7.005Z" />
    </svg>
  );
  return (
    <svg aria-label="Home" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M9.005 16.545a2.997 2.997 0 0 1 2.997-2.997A2.997 2.997 0 0 1 15 16.545V22h7V11.543L12 2 2 11.543V22h7.005Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function SearchIcon({ active = false }: { active?: boolean }) {
  if (active) return (
    <svg aria-label="Search" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M18.5 10.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      <line stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" x1="16.511" x2="21.643" y1="16.511" y2="21.643" />
    </svg>
  );
  return (
    <svg aria-label="Search" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M19 10.5A8.5 8.5 0 1 1 10.5 2a8.5 8.5 0 0 1 8.5 8.5Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="16.511" x2="22" y1="16.511" y2="22" />
    </svg>
  );
}

export function ReelsIcon({ active = false }: { active?: boolean }) {
  if (active) return (
    <svg aria-label="Reels" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="m12.823 1 2.974 5.002h-5.58l-2.65-4.971c.206-.013.419-.022.642-.027L8.55 1Zm2.327 0h.298c3.06 0 4.468.754 5.64 1.887a6.007 6.007 0 0 1 1.596 2.996l.07.378h-4.692L15.15 1Zm-9.667.377L7.95 6.002H1.244a6.01 6.01 0 0 1 3.942-4.53Zm9.735 12.834-4.545-2.624a.909.909 0 0 0-1.356.668l-.008.12v5.248a.91.91 0 0 0 1.255.84l.109-.053 4.545-2.624a.909.909 0 0 0 .1-1.507l-.1-.068-4.545-2.624Zm-2.256 7.539h.163a7.72 7.72 0 0 1-.325.05l.162-.05ZM23 7.002H1v10.5c0 3.325 1.053 4.986 3.056 5.94.595.282 1.259.468 2.01.574l.244.03c.655.073 1.284.096 2.457.096h6.466c1.174 0 1.803-.023 2.457-.096l.244-.03a6.476 6.476 0 0 0 2.01-.574c2.003-.954 3.056-2.615 3.056-5.94V7.002Z" />
    </svg>
  );
  return (
    <svg aria-label="Reels" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="2.049" x2="21.95" y1="7.002" y2="7.002" />
      <line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="13.504" x2="16.362" y1="2.001" y2="7.002" />
      <line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="7.207" x2="10.002" y1="2.001" y2="7.002" />
      <path d="M2 12.001v3.449c0 2.849.698 4.006 1.606 4.945.94.908 2.098 1.607 4.946 1.607h6.896c2.849 0 4.006-.699 4.946-1.607.908-.939 1.606-2.096 1.606-4.945V12.001c0-2.849-.698-4.006-1.606-4.945C19.454 6.148 18.296 5.449 15.448 5.449H8.552c-2.848 0-4.006.699-4.946 1.607C2.698 7.995 2 9.152 2 12.001Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d="M9.763 17.664a.908.908 0 0 1-.454-.787V11.63a.909.909 0 0 1 1.364-.788l4.545 2.624a.909.909 0 0 1 0 1.575l-4.545 2.624a.91.91 0 0 1-.91 0Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function MessengerIcon({ active = false }: { active?: boolean }) {
  if (active) return (
    <svg aria-label="Messenger" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M12.003 1.131a10.487 10.487 0 0 0-10.87 10.497 10.49 10.49 0 0 0 3.412 7.771l.054 1.592a1.7 1.7 0 0 0 2.388 1.49l1.718-.756a10.514 10.514 0 0 0 3.298.527 10.487 10.487 0 0 0 10.87-10.497A10.487 10.487 0 0 0 12.003 1.13Zm5.121 8.27-2.502 3.966a1.5 1.5 0 0 1-2.171.436l-1.99-1.49a.6.6 0 0 0-.721 0l-2.686 2.036a.474.474 0 0 1-.688-.633l2.502-3.966a1.5 1.5 0 0 1 2.171-.436l1.99 1.49a.6.6 0 0 0 .722 0l2.685-2.036a.474.474 0 0 1 .688.633Z" />
    </svg>
  );
  return (
    <svg aria-label="Messenger" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M12.003 2.001a9.705 9.705 0 1 1 0 19.4 10.876 10.876 0 0 1-2.895-.384.798.798 0 0 0-.533.04l-1.984.876a.801.801 0 0 1-1.123-.708l-.054-1.78a.806.806 0 0 0-.27-.569 9.49 9.49 0 0 1-3.14-7.175 9.65 9.65 0 0 1 10-9.7Z" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth="1.739" />
      <path d="M17.79 10.132a.659.659 0 0 0-.962-.873l-2.556 2.05a.63.63 0 0 1-.758.002L11.06 9.47a1.576 1.576 0 0 0-2.277.42l-2.567 3.98a.659.659 0 0 0 .961.873l2.556-2.05a.63.63 0 0 1 .759-.002l2.452 1.84a1.576 1.576 0 0 0 2.278-.42Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.739" />
    </svg>
  );
}

export function HeartIcon({ active = false }: { active?: boolean }) {
  if (active) return (
    <svg aria-label="Unlike" className="text-[var(--ig-red)]" fill="currentColor" height="24" viewBox="0 0 48 48" width="24">
      <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z" />
    </svg>
  );
  return (
    <svg aria-label="Like" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-1.834-1.527-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z" />
    </svg>
  );
}

export function CommentIcon() {
  return (
    <svg aria-label="Comment" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg aria-label="Share" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="22" x2="9.218" y1="3" y2="10.083" />
      <polygon fill="none" points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function SaveIcon({ active = false }: { active?: boolean }) {
  if (active) return (
    <svg aria-label="Remove" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M20 22a.999.999 0 0 1-.687-.273L12 14.815l-7.313 6.912A1 1 0 0 1 3 21V3a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1Z" />
    </svg>
  );
  return (
    <svg aria-label="Save" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <polygon fill="none" points="20 21 12 13.44 4 21 4 3 20 3 20 21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function MoreIcon() {
  return (
    <svg aria-label="More options" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="6" cy="12" r="1.5" />
      <circle cx="18" cy="12" r="1.5" />
    </svg>
  );
}

export function CreateIcon() {
  return (
    <svg aria-label="New post" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M2 12v3.45c0 2.849.698 4.005 1.606 4.944.94.909 2.098 1.608 4.946 1.608h6.896c2.849 0 4.006-.7 4.946-1.608C21.302 19.455 22 18.3 22 15.45V8.552c0-2.849-.698-4.006-1.606-4.945C19.454 2.7 18.296 2 15.448 2H8.552c-2.848 0-4.006.699-4.946 1.607C2.698 4.547 2 5.703 2 8.552Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="6.545" x2="17.455" y1="12.001" y2="12.001" />
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="12.003" x2="12.003" y1="6.545" y2="17.455" />
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg aria-label="Back" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="2.909" x2="22.001" y1="12.004" y2="12.004" />
      <polyline fill="none" points="9.276 4.726 2.001 12.004 9.276 19.274" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function NotificationIcon() {
  return (
    <svg aria-label="Notifications" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-1.834-1.527-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938m0-2a6.04 6.04 0 0 0-4.797 2.127 6.052 6.052 0 0 0-4.787-2.127A6.985 6.985 0 0 0 .5 9.122c0 3.61 2.55 5.827 5.015 7.97.283.246.569.494.853.747l1.027.918a44.998 44.998 0 0 0 3.518 3.018 2 2 0 0 0 2.174 0 45.263 45.263 0 0 0 3.626-3.115l.922-.824c.293-.26.59-.519.885-.774 2.334-2.025 4.98-4.32 4.98-7.94a6.985 6.985 0 0 0-6.708-7.218Z" />
    </svg>
  );
}

export function VerifiedBadge({ size = 12 }: { size?: number }) {
  return (
    <svg aria-label="Verified" className="inline-block ml-1 text-[#0095f6]" fill="currentColor" height={size} viewBox="0 0 40 40" width={size}>
      <path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z" fillRule="evenodd" />
    </svg>
  );
}

export function GridIcon({ active = false }: { active?: boolean }) {
  return (
    <svg aria-label="Posts" fill="currentColor" height="12" viewBox="0 0 24 24" width="12" className={active ? 'text-[var(--ig-text-primary)]' : 'text-[var(--ig-text-tertiary)]'}>
      <rect fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="18" x="3" y="3" />
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="9.015" x2="9.015" y1="3" y2="21" />
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="14.985" x2="14.985" y1="3" y2="21" />
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="21" x2="3" y1="9.015" y2="9.015" />
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="21" x2="3" y1="14.985" y2="14.985" />
    </svg>
  );
}

export function ReelsSmallIcon({ active = false }: { active?: boolean }) {
  return (
    <svg aria-label="Reels" fill="currentColor" height="12" viewBox="0 0 24 24" width="12" className={active ? 'text-[var(--ig-text-primary)]' : 'text-[var(--ig-text-tertiary)]'}>
      <line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="2.049" x2="21.95" y1="7.002" y2="7.002" />
      <line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="13.504" x2="16.362" y1="2.001" y2="7.002" />
      <line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="7.207" x2="10.002" y1="2.001" y2="7.002" />
      <path d="M2 12.001v3.449c0 2.849.698 4.006 1.606 4.945.94.908 2.098 1.607 4.946 1.607h6.896c2.849 0 4.006-.699 4.946-1.607.908-.939 1.606-2.096 1.606-4.945V12.001c0-2.849-.698-4.006-1.606-4.945C19.454 6.148 18.296 5.449 15.448 5.449H8.552c-2.848 0-4.006.699-4.946 1.607C2.698 7.995 2 9.152 2 12.001Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d="M9.763 17.664a.908.908 0 0 1-.454-.787V11.63a.909.909 0 0 1 1.364-.788l4.545 2.624a.909.909 0 0 1 0 1.575l-4.545 2.624a.91.91 0 0 1-.91 0Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function TaggedIcon({ active = false }: { active?: boolean }) {
  return (
    <svg aria-label="Tagged" fill="currentColor" height="12" viewBox="0 0 24 24" width="12" className={active ? 'text-[var(--ig-text-primary)]' : 'text-[var(--ig-text-tertiary)]'}>
      <path d="M10.201 3.797 12 1.997l1.799 1.8a1.59 1.59 0 0 0 1.124.465h2.18a1.59 1.59 0 0 1 1.59 1.59v2.18c0 .422.167.826.466 1.124L21 10.956 19.2 12.755a1.59 1.59 0 0 0-.466 1.124v2.18a1.59 1.59 0 0 1-1.59 1.59h-2.18a1.59 1.59 0 0 0-1.124.466L12 19.915l-1.799-1.8a1.59 1.59 0 0 0-1.124-.466H6.897a1.59 1.59 0 0 1-1.59-1.59v-2.18a1.59 1.59 0 0 0-.465-1.124L3.042 10.956l1.8-1.799A1.59 1.59 0 0 0 5.307 8.033V5.852a1.59 1.59 0 0 1 1.59-1.59h2.18a1.59 1.59 0 0 0 1.124-.465Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function CameraIcon() {
  return (
    <svg aria-label="Camera" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6ZM4.2 10.5a7.8 7.8 0 1 1 15.6 0 7.8 7.8 0 0 1-15.6 0Z" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function InfoIcon() {
  return (
    <svg aria-label="View Thread Details" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <circle cx="12.001" cy="12.005" fill="none" r="10.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <circle cx="11.819" cy="7.709" r="1.25" />
      <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="10.569" x2="13.432" y1="16.777" y2="16.777" />
      <polyline fill="none" points="10.569 11.05 12 11.05 12 16.777" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg aria-label="Audio call" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M18.227 22.912c-4.913 0-9.286-3.627-11.486-5.828C4.486 14.83.731 10.291.921 5.231a3.289 3.289 0 0 1 .908-2.138l1.352-1.325a1.376 1.376 0 0 1 1.953.09l3.321 3.662a1.389 1.389 0 0 1-.075 1.898l-1.07 1.07a.75.75 0 0 0-.106.948 21.347 21.347 0 0 0 2.818 3.242 20.3 20.3 0 0 0 3.315 2.872.75.75 0 0 0 .94-.118l1.063-1.063a1.389 1.389 0 0 1 1.897-.074l3.662 3.32a1.376 1.376 0 0 1 .09 1.954l-1.325 1.352a3.289 3.289 0 0 1-2.138.907Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function VideoCallIcon() {
  return (
    <svg aria-label="Video call" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <rect fill="none" height="18" rx="3" ry="3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" width="16.999" x="1" y="3" />
      <path d="m17.999 9.146 2.495-2.256A1.5 1.5 0 0 1 23 8.003v7.994a1.5 1.5 0 0 1-2.506 1.113L18 14.854" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function NewMessageIcon() {
  return (
    <svg aria-label="New message" fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
      <path d="M12.202 3.203H5.25a3 3 0 0 0-3 3V18.75a3 3 0 0 0 3 3h12.547a3 3 0 0 0 3-3v-6.952" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d="M14.002 4.199 19.001 9.198" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d="M10.002 8.199 19.001 3.199 20.802 4.999 15.802 13.999 10.002 14.999Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}
