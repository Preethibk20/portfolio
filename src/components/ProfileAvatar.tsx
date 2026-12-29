import type { ProfileId } from '../types/portfolio';

interface ProfileAvatarProps {
  profileId: ProfileId;
  accentFrom: string;
  accentTo: string;
}

export function ProfileAvatar({ profileId, accentFrom, accentTo }: ProfileAvatarProps) {
  const gradientId = `avatar-grad-${profileId}`;

  return (
    <div
      className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 shadow-lg transition-transform duration-300 group-hover:scale-[1.02]"
      style={{
        background: `linear-gradient(145deg, ${accentFrom}33 0%, #121320 52%, ${accentTo}26 100%)`,
      }}
    >
      {/* Subtle diagonal sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
      />

      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-20 w-20 sm:h-24 sm:w-24"
      >
        <defs>
          <linearGradient id={gradientId} x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={accentFrom} />
            <stop offset="100%" stopColor={accentTo} />
          </linearGradient>
        </defs>

        {profileId === 'recruiter' && (
          <>
            {/* Briefcase + star badge silhouette */}
            <circle cx="60" cy="60" r="42" fill={`url(#${gradientId})`} fillOpacity="0.18" />
            <rect
              x="28"
              y="42"
              width="64"
              height="44"
              rx="10"
              fill="#11121E"
              stroke={`url(#${gradientId})`}
              strokeWidth="4"
            />
            <path
              d="M46 42V35C46 31.6863 48.6863 29 52 29H68C71.3137 29 74 31.6863 74 35V42"
              stroke={`url(#${gradientId})`}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path d="M28 58H92" stroke={accentFrom} strokeOpacity="0.5" strokeWidth="3" />
            <circle cx="60" cy="58" r="6" fill="#F8FAFC" />
          </>
        )}

        {profileId === 'developer' && (
          <>
            {/* Terminal brackets + spark node */}
            <circle cx="60" cy="60" r="42" fill={`url(#${gradientId})`} fillOpacity="0.18" />
            <rect
              x="24"
              y="30"
              width="72"
              height="60"
              rx="12"
              fill="#11121E"
              stroke={`url(#${gradientId})`}
              strokeWidth="4"
            />
            <path
              d="M47 49L35 60L47 71"
              stroke="#F8FAFC"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M73 49L85 60L73 71"
              stroke="#F8FAFC"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M64 44L56 76"
              stroke={`url(#${gradientId})`}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </>
        )}

        {profileId === 'founder' && (
          <>
            {/* Rocket / launch trajectory */}
            <circle cx="60" cy="60" r="42" fill={`url(#${gradientId})`} fillOpacity="0.18" />
            <path
              d="M60 22C74 32 81 48 80 68L68 80H52L40 68C39 48 46 32 60 22Z"
              fill="#11121E"
              stroke={`url(#${gradientId})`}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="52" r="8" fill="#F8FAFC" />
            <path
              d="M40 63L28 73L36 80M80 63L92 73L84 80"
              stroke={accentFrom}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M54 84L60 96L66 84"
              stroke={accentTo}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {profileId === 'browser' && (
          <>
            {/* Warm headphones / cinema popcorn vibe */}
            <circle cx="60" cy="60" r="42" fill={`url(#${gradientId})`} fillOpacity="0.18" />
            <circle
              cx="60"
              cy="62"
              r="24"
              fill="#11121E"
              stroke={`url(#${gradientId})`}
              strokeWidth="4"
            />
            <circle cx="51" cy="58" r="3.5" fill="#F8FAFC" />
            <circle cx="69" cy="58" r="3.5" fill="#F8FAFC" />
            <path
              d="M50 69C53 73 67 73 70 69"
              stroke="#F8FAFC"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <path
              d="M34 55C34 39 45 28 60 28C75 28 86 39 86 55"
              stroke={accentFrom}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}
