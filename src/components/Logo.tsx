const logoSource = '/73b46e97-e373-6fd5-16cb-d040ec19b5ed.jpeg';

export function Logo({ className = '', light = false }: { className?: string; light?: boolean }) {
  if (!light) {
    return (
      <img
        src={logoSource}
        alt="ChiFy"
        className={`h-16 w-64 object-cover object-center mix-blend-multiply ${className}`}
      />
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LightLogoMark />
      <span className="font-sans text-xl font-extrabold tracking-tight text-white">
        Chi<span className="text-primary-300">Fy</span>
      </span>
    </div>
  );
}

function LightLogoMark() {
  return (
    <svg className="h-10 w-10 shrink-0" viewBox="0 0 40 40" role="img" aria-label="ChiFy logo">
      <defs>
        <filter id="chify-logo-invert" colorInterpolationFilters="sRGB">
          <feColorMatrix values="-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0" />
        </filter>
        <mask id="chify-logo-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40">
          <image
            href={logoSource}
            x="0"
            y="-8"
            width="110"
            height="73"
            preserveAspectRatio="none"
            filter="url(#chify-logo-invert)"
          />
        </mask>
      </defs>
      <rect width="40" height="40" fill="white" mask="url(#chify-logo-mask)" />
    </svg>
  );
}
