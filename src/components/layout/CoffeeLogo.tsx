export default function CoffeeLogo({ className = "brand-logo" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="23" fill="#2f1f17" />
      <path d="M19 15.5c-2.6-2.1 2.1-3.6 0-6.3" fill="none" stroke="#e8a94e" strokeWidth="3" strokeLinecap="round" />
      <path d="M27.5 15.5c-2.6-2.1 2.1-3.6 0-6.3" fill="none" stroke="#e8a94e" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="22.5" cy="19.8" rx="10.5" ry="2.4" fill="#8a5a2b" />
      <path d="M12 19.5h21v8.2c0 4.4-3.6 8-8 8h-5c-4.4 0-8-3.6-8-8v-8.2z" fill="#faf6f1" />
      <path d="M33 22.2h1.8a4.4 4.4 0 0 1 0 8.8H32" fill="none" stroke="#faf6f1" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="18.8" cy="26" r="1.8" fill="#2f1f17" />
      <circle cx="26.2" cy="26" r="1.8" fill="#2f1f17" />
      <path d="M19.6 29.6c1.7 1.9 4.1 1.9 5.8 0" fill="none" stroke="#2f1f17" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="15.9" cy="29.2" rx="1.9" ry="1.3" fill="#e8a94e" opacity="0.85" />
      <ellipse cx="29.1" cy="29.2" rx="1.9" ry="1.3" fill="#e8a94e" opacity="0.85" />
      <path d="M15.3 22.8c-.7 1.8-.7 3.6 0 5.4" fill="none" stroke="#e6d9c3" strokeWidth="2" strokeLinecap="round" />
      <path d="M13.5 39h18" stroke="#e8a94e" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
