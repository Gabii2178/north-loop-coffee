export default function CoffeeLogo({ className = "brand-logo" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="23" fill="#2f1f17" />
      <circle cx="24" cy="24" r="19.5" fill="none" stroke="rgba(250,246,241,.16)" strokeWidth="1" />
      <path d="M19.5 17.5c-1.8-1.6 1.8-2.8 0-5.2" fill="none" stroke="#c8873a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M27.5 17.5c-1.8-1.6 1.8-2.8 0-5.2" fill="none" stroke="#c8873a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M13.5 20.5h17v7.2c0 3.6-2.9 6.5-6.5 6.5h-4c-3.6 0-6.5-2.9-6.5-6.5v-7.2z" fill="#faf6f1" />
      <path d="M16.5 24h11" stroke="#c8873a" strokeWidth="2" strokeLinecap="round" />
      <path d="M30.5 22.5h1.8a4.2 4.2 0 0 1 0 8.4h-2.2" fill="none" stroke="#faf6f1" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M15 38.2h16" stroke="#c8873a" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
