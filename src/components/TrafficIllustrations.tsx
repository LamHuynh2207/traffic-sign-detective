import React from 'react';
import type { BadgeTierId, VisualId } from '../data/knowledgeData';

interface TrafficIllustrationProps {
  visual: VisualId;
  size?: 'sm' | 'md' | 'lg';
}

function BicycleIcon({ color }: { color: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="66" cy="122" r="22" />
      <circle cx="134" cy="122" r="22" />
      <circle cx="66" cy="122" r="3" fill={color} />
      <circle cx="134" cy="122" r="3" fill={color} />
      <path d="M66 122 L95 122 L116 90 L84 90 Z" />
      <path d="M95 122 L80 82" />
      <path d="M72 82 L88 82" />
      <path d="M134 122 L114 78 L126 74" />
    </g>
  );
}

export const TrafficIllustration: React.FC<TrafficIllustrationProps> = ({
  visual,
  size = 'lg',
}) => {
  const signSizeClass =
    size === 'sm'
      ? 'w-24 h-24 sm:w-28 sm:h-28'
      : size === 'md'
        ? 'w-32 h-32 sm:w-36 sm:h-36'
        : 'w-44 h-44 sm:w-52 sm:h-52';

  if (visual === 'no-right-turn') {
    return (
      <svg
        viewBox="0 0 200 200"
        className={signSizeClass}
        role="img"
        aria-label="Circular red-bordered traffic sign with a black right-turn arrow and red diagonal slash"
      >
        <circle cx="100" cy="100" r="88" fill="#FFFFFF" stroke="#E53935" strokeWidth="16" />
        <path
          d="M74 146 V98 C74 82 84 72 100 72 H130"
          fill="none"
          stroke="#16243E"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon points="150,72 122,50 122,94" fill="#16243E" />
        <line
          x1="44"
          y1="44"
          x2="156"
          y2="156"
          stroke="#E53935"
          strokeWidth="15"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (visual === 'traffic-lights') {
    return (
      <svg
        viewBox="0 0 200 200"
        className={signSizeClass}
        role="img"
        aria-label="Rectangular traffic lights sign showing red, yellow, and green vertical lights"
      >
        <rect
          x="52"
          y="14"
          width="96"
          height="172"
          rx="18"
          fill="#263238"
          stroke="#16243E"
          strokeWidth="7"
        />
        <rect x="60" y="22" width="80" height="156" rx="12" fill="#37474F" />
        <circle cx="100" cy="52" r="21" fill="#F15B5B" stroke="#1E293B" strokeWidth="3" />
        <circle cx="93" cy="45" r="5" fill="#FFCDD2" opacity="0.7" />
        <circle cx="100" cy="100" r="21" fill="#FFC928" stroke="#1E293B" strokeWidth="3" />
        <circle cx="93" cy="93" r="5" fill="#FFF9C4" opacity="0.75" />
        <circle cx="100" cy="148" r="21" fill="#37B76A" stroke="#1E293B" strokeWidth="3" />
        <circle cx="93" cy="141" r="5" fill="#C8E6C9" opacity="0.7" />
      </svg>
    );
  }

  if (visual === 'cycle-lane') {
    return (
      <svg
        viewBox="0 0 200 200"
        className={signSizeClass}
        role="img"
        aria-label="Rectangular blue traffic sign with a white bicycle in the center"
      >
        <rect x="20" y="20" width="160" height="160" rx="22" fill="#2196F3" stroke="#1565C0" strokeWidth="6" />
        <rect x="30" y="30" width="140" height="140" rx="15" fill="none" stroke="#FFFFFF" strokeWidth="5" />
        <g transform="translate(0, -4)">
          <BicycleIcon color="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (visual === 'school-ahead') {
    return (
      <svg
        viewBox="0 0 200 200"
        className={signSizeClass}
        role="img"
        aria-label="Yellow triangular warning sign with a red border and two walking students"
      >
        <path
          d="M100 22 L182 168 Q186 176 177 176 H23 Q14 176 18 168 Z"
          fill="#FFC928"
          stroke="#E53935"
          strokeWidth="15"
          strokeLinejoin="round"
        />
        <circle cx="88" cy="86" r="9.5" fill="#16243E" />
        <path
          d="M78 100 C78 96 96 96 97 101 L100 125 L94 127 L91 154 H84 L82 130 L76 154 H69 L75 123 Z"
          fill="#16243E"
        />
        <rect x="70" y="101" width="9" height="18" rx="3" fill="#16243E" />
        <circle cx="116" cy="96" r="8" fill="#16243E" />
        <path
          d="M107 108 C107 105 124 105 125 110 L127 129 L121 131 L122 154 H115 L113 133 L107 154 H101 L107 127 Z"
          fill="#16243E"
        />
        <line x1="94" y1="108" x2="109" y2="114" stroke="#16243E" strokeWidth="5.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (visual === 'no-cycling') {
    return (
      <svg
        viewBox="0 0 200 200"
        className={signSizeClass}
        role="img"
        aria-label="Circular red-bordered sign with a black bicycle and a red diagonal slash"
      >
        <circle cx="100" cy="100" r="88" fill="#FFFFFF" stroke="#E53935" strokeWidth="16" />
        <g transform="translate(0, -4)">
          <BicycleIcon color="#16243E" />
        </g>
        <line
          x1="44"
          y1="44"
          x2="156"
          y2="156"
          stroke="#E53935"
          strokeWidth="15"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (visual === 'hospital-ahead') {
    return (
      <svg
        viewBox="0 0 200 200"
        className={signSizeClass}
        role="img"
        aria-label="Blue rectangular Hospital ahead sign with a white H and red medical cross"
      >
        <rect x="20" y="20" width="160" height="160" rx="22" fill="#2196F3" stroke="#1565C0" strokeWidth="6" />
        <rect x="30" y="30" width="140" height="140" rx="15" fill="none" stroke="#FFFFFF" strokeWidth="5" />
        {/* White H */}
        <rect x="58" y="56" width="18" height="88" rx="4" fill="#FFFFFF" />
        <rect x="124" y="56" width="18" height="88" rx="4" fill="#FFFFFF" />
        <rect x="58" y="91" width="84" height="18" rx="4" fill="#FFFFFF" />
        {/* Red medical cross accent at top center */}
        <rect x="94" y="42" width="12" height="32" rx="3" fill="#F15B5B" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="84" y="52" width="32" height="12" rx="3" fill="#F15B5B" stroke="#FFFFFF" strokeWidth="2.5" />
      </svg>
    );
  }

  if (visual === 'scene-red-light') {
    return (
      <svg
        viewBox="0 0 360 190"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Illustration of a student on a bicycle stopping at a red traffic light"
      >
        <rect width="360" height="190" rx="18" fill="#E6F3FF" />
        <ellipse cx="72" cy="40" rx="26" ry="11" fill="#FFFFFF" />
        <ellipse cx="90" cy="36" rx="18" ry="10" fill="#FFFFFF" />
        <rect x="0" y="128" width="360" height="62" fill="#475569" />
        <rect x="0" y="120" width="360" height="10" fill="#37B76A" />
        <rect x="195" y="136" width="28" height="9" rx="2" fill="#FFFFFF" />
        <rect x="195" y="152" width="28" height="9" rx="2" fill="#FFFFFF" />
        <rect x="195" y="168" width="28" height="9" rx="2" fill="#FFFFFF" />
        <rect x="172" y="134" width="6" height="50" fill="#FFC928" />
        <rect x="275" y="54" width="8" height="78" fill="#334155" />
        <rect x="256" y="18" width="46" height="84" rx="10" fill="#1E293B" />
        <circle cx="279" cy="38" r="10" fill="#F15B5B" />
        <circle cx="279" cy="38" r="14" fill="#F15B5B" opacity="0.28" />
        <circle cx="279" cy="60" r="10" fill="#475569" />
        <circle cx="279" cy="82" r="10" fill="#475569" />
        <g transform="translate(46, 52)">
          <circle cx="30" cy="86" r="18" fill="none" stroke="#1E293B" strokeWidth="5" />
          <circle cx="88" cy="86" r="18" fill="none" stroke="#1E293B" strokeWidth="5" />
          <path d="M30 86 L56 86 L74 58 L46 58 Z" fill="none" stroke="#2196F3" strokeWidth="5" strokeLinejoin="round" />
          <path d="M56 86 L43 49 M88 86 L72 48 L82 46" fill="none" stroke="#2196F3" strokeWidth="5" strokeLinecap="round" />
          <path d="M44 50 L54 28 L68 46" fill="none" stroke="#FF8A34" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="56" cy="18" r="11" fill="#FDBA74" />
          <path d="M44 17 C44 8 68 8 68 17 Z" fill="#FFC928" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  if (visual === 'scene-cross-road') {
    return (
      <svg
        viewBox="0 0 360 190"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Illustration of a student waiting safely on the sidewalk and looking left and right before crossing the road"
      >
        <rect width="360" height="190" rx="18" fill="#E6F3FF" />
        <rect x="44" y="72" width="10" height="36" fill="#92400E" />
        <circle cx="49" cy="60" r="24" fill="#37B76A" />
        <rect x="0" y="106" width="360" height="22" fill="#CBD5E1" />
        <rect x="0" y="128" width="360" height="62" fill="#475569" />
        <line x1="16" y1="158" x2="64" y2="158" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="16 14" strokeLinecap="round" />
        <line x1="90" y1="158" x2="344" y2="158" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="16 14" strokeLinecap="round" />
        <g transform="translate(226, 126)">
          <rect x="0" y="12" width="76" height="22" rx="8" fill="#FF8A34" />
          <path d="M14 12 L24 0 H54 L64 12 Z" fill="#FFC928" />
          <circle cx="18" cy="35" r="8" fill="#1E293B" />
          <circle cx="58" cy="35" r="8" fill="#1E293B" />
        </g>
        <g transform="translate(106, 56)">
          <rect x="14" y="34" width="20" height="28" rx="6" fill="#2196F3" />
          <line x1="19" y1="62" x2="17" y2="80" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <line x1="29" y1="62" x2="31" y2="80" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <circle cx="24" cy="20" r="12" fill="#FDBA74" />
          <path d="M12 18 C12 8 36 8 36 18 Z" fill="#1E293B" />
          <path d="M-12 20 H2 M-12 20 L-7 15 M-12 20 L-7 25" fill="none" stroke="#2196F3" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 20 H60 M60 20 L55 15 M60 20 L55 25" fill="none" stroke="#2196F3" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  if (visual === 'scene-helmet') {
    return (
      <svg
        viewBox="0 0 360 190"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Illustration showing a bicycle safety helmet reminder"
      >
        <rect width="360" height="190" rx="18" fill="#E6F3FF" />
        <rect x="0" y="132" width="360" height="58" fill="#64748B" />
        <rect x="0" y="122" width="360" height="10" fill="#37B76A" />
        <g transform="translate(50, 56)">
          <circle cx="26" cy="84" r="17" fill="none" stroke="#1E293B" strokeWidth="5" />
          <circle cx="80" cy="84" r="17" fill="none" stroke="#1E293B" strokeWidth="5" />
          <path d="M26 84 L50 84 L68 58 L42 58 Z" fill="none" stroke="#F15B5B" strokeWidth="5" strokeLinejoin="round" />
          <path d="M50 84 L38 48 M80 84 L66 48 L75 46" fill="none" stroke="#F15B5B" strokeWidth="5" strokeLinecap="round" />
          <path d="M40 50 L50 28 L64 46" fill="none" stroke="#2196F3" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="52" cy="18" r="11" fill="#FDBA74" />
          <path d="M42 15 C42 7 62 7 62 15" fill="#1E293B" />
        </g>
        <g transform="translate(188, 22)">
          <rect x="0" y="0" width="122" height="72" rx="18" fill="#FFFFFF" stroke="#2196F3" strokeWidth="3.5" />
          <polygon points="16,72 34,72 14,88" fill="#FFFFFF" stroke="#2196F3" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="14" y="64" width="24" height="10" fill="#FFFFFF" />
          <path d="M36 44 C36 22 86 22 86 44 Z" fill="#FFC928" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M34 44 H88" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <path d="M46 44 L54 57 H68 L74 44" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  if (visual === 'tip-pavement') {
    return (
      <svg
        viewBox="0 0 360 190"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Illustration of a student walking safely on the pavement"
      >
        <rect width="360" height="190" rx="18" fill="#E6F3FF" />
        <rect x="0" y="102" width="360" height="34" fill="#E2E8F0" />
        <rect x="0" y="136" width="360" height="54" fill="#475569" />
        <line x1="24" y1="163" x2="336" y2="163" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="18 14" strokeLinecap="round" />
        {/* Curb */}
        <rect x="0" y="132" width="360" height="6" fill="#94A3B8" />
        {/* Walking student */}
        <g transform="translate(152, 42)">
          <circle cx="26" cy="18" r="12" fill="#FDBA74" />
          <path d="M14 16 C14 6 38 6 38 16 Z" fill="#1E293B" />
          <rect x="16" y="32" width="20" height="28" rx="6" fill="#37B76A" />
          <line x1="20" y1="60" x2="14" y2="82" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <line x1="32" y1="60" x2="39" y2="82" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        </g>
        {/* Safe green checkmark badge */}
        <circle cx="290" cy="48" r="20" fill="#37B76A" />
        <path d="M281 48 L287 54 L300 41" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (visual === 'tip-obey-signs') {
    return (
      <svg
        viewBox="0 0 360 190"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Illustration of traffic signs along a clean road"
      >
        <rect width="360" height="190" rx="18" fill="#E6F3FF" />
        <rect x="0" y="130" width="360" height="60" fill="#475569" />
        <rect x="0" y="122" width="360" height="10" fill="#37B76A" />
        {/* Pole 1: Triangle school sign */}
        <rect x="96" y="84" width="6" height="44" fill="#334155" />
        <path d="M99 30 L132 86 H66 Z" fill="#FFC928" stroke="#E53935" strokeWidth="6" strokeLinejoin="round" />
        {/* Pole 2: Blue cycle lane sign */}
        <rect x="242" y="84" width="6" height="44" fill="#334155" />
        <rect x="218" y="34" width="54" height="54" rx="10" fill="#2196F3" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="235" cy="67" r="7" fill="none" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="256" cy="67" r="7" fill="none" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M235 67 L245 55 L256 67" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }

  if (visual === 'tip-no-phone') {
    return (
      <svg
        viewBox="0 0 360 190"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Illustration showing a prohibition sign over a smartphone next to a road crossing"
      >
        <rect width="360" height="190" rx="18" fill="#E6F3FF" />
        <rect x="0" y="138" width="360" height="52" fill="#475569" />
        <rect x="64" y="148" width="44" height="10" rx="2" fill="#FFFFFF" />
        <rect x="158" y="148" width="44" height="10" rx="2" fill="#FFFFFF" />
        <rect x="252" y="148" width="44" height="10" rx="2" fill="#FFFFFF" />
        {/* Phone inside prohibition circle */}
        <circle cx="180" cy="76" r="52" fill="#FFFFFF" stroke="#F15B5B" strokeWidth="10" />
        <rect x="163" y="46" width="34" height="58" rx="6" fill="#1E293B" />
        <rect x="168" y="54" width="24" height="38" rx="2" fill="#93C5FD" />
        <line x1="146" y1="42" x2="214" y2="110" stroke="#F15B5B" strokeWidth="10" strokeLinecap="round" />
      </svg>
    );
  }

  // challenge-school
  return (
    <svg
      viewBox="0 0 360 190"
      className="w-full max-w-[340px] h-auto"
      role="img"
      aria-label="Illustration of a driver slowing down near a school ahead warning sign"
    >
      <rect width="360" height="190" rx="18" fill="#E6F3FF" />
      <rect x="0" y="132" width="360" height="58" fill="#475569" />
      <rect x="0" y="122" width="360" height="10" fill="#37B76A" />
      {/* School building */}
      <rect x="28" y="58" width="84" height="64" rx="6" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3" />
      <polygon points="22,58 70,28 118,58" fill="#FF8A34" />
      <rect x="58" y="88" width="24" height="34" rx="3" fill="#2196F3" />
      {/* Warning sign */}
      <rect x="150" y="86" width="6" height="40" fill="#334155" />
      <path d="M153 38 L184 90 H122 Z" fill="#FFC928" stroke="#E53935" strokeWidth="6" strokeLinejoin="round" />
      {/* Car slowing down */}
      <g transform="translate(226, 108)">
        <rect x="0" y="14" width="84" height="24" rx="9" fill="#2196F3" />
        <path d="M16 14 L26 0 H58 L68 14 Z" fill="#93C5FD" />
        <circle cx="20" cy="40" r="9" fill="#1E293B" />
        <circle cx="64" cy="40" r="9" fill="#1E293B" />
      </g>
    </svg>
  );
};

export const DetectiveMascot: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'lg' }) => (
  <svg
    viewBox="0 0 180 150"
    className={size === 'sm' ? 'w-20 h-16' : 'w-36 h-28 sm:w-44 sm:h-36'}
    role="img"
    aria-label="Cartoon Traffic Detective mascot holding a magnifying glass beside a traffic sign"
  >
    {/* Background friendly badge circle */}
    <circle cx="90" cy="78" r="64" fill="#E6F3FF" stroke="#2196F3" strokeWidth="4" />

    {/* Mini Traffic Sign behind detective */}
    <rect x="132" y="78" width="5" height="46" fill="#334155" />
    <path
      d="M134.5 34 L160 78 H109 Z"
      fill="#FFC928"
      stroke="#F15B5B"
      strokeWidth="6"
      strokeLinejoin="round"
    />
    <rect x="132.5" y="51" width="4" height="13" rx="2" fill="#16243E" />
    <circle cx="134.5" cy="70" r="2.5" fill="#16243E" />

    {/* Detective shoulders & coat */}
    <path
      d="M44 134 C44 106 60 96 80 96 C100 96 116 106 116 134 Z"
      fill="#FF8A34"
      stroke="#16243E"
      strokeWidth="3.5"
    />
    {/* Scarf / Collar */}
    <path d="M66 96 L80 112 L94 96" fill="#FFC928" stroke="#16243E" strokeWidth="3" strokeLinejoin="round" />

    {/* Detective Head */}
    <circle cx="80" cy="68" r="24" fill="#FDBA74" stroke="#16243E" strokeWidth="3.5" />
    {/* Eyes & cheerful smile */}
    <circle cx="72" cy="67" r="3" fill="#16243E" />
    <circle cx="88" cy="67" r="3" fill="#16243E" />
    <path d="M72 76 Q80 83 88 76" fill="none" stroke="#16243E" strokeWidth="3" strokeLinecap="round" />

    {/* Detective Hat */}
    <ellipse cx="80" cy="48" rx="30" ry="6" fill="#2196F3" stroke="#16243E" strokeWidth="3.5" />
    <path
      d="M57 47 C59 29 101 29 103 47 Z"
      fill="#2196F3"
      stroke="#16243E"
      strokeWidth="3.5"
    />
    <rect x="61" y="42" width="38" height="5" fill="#FFC928" />

    {/* Magnifying Glass */}
    <circle cx="44" cy="90" r="15" fill="#FFFFFF" fillOpacity="0.9" stroke="#16243E" strokeWidth="4.5" />
    <circle cx="44" cy="90" r="10" fill="#BFDBFE" fillOpacity="0.6" />
    <line x1="55" y1="101" x2="68" y2="114" stroke="#16243E" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

export const AchievementBadge: React.FC<{ tier: BadgeTierId; size?: 'sm' | 'lg' }> = ({
  tier,
  size = 'lg',
}) => {
  const palette: Record<
    BadgeTierId,
    { outer: string; inner: string; ribbon: string; star: string; label: string }
  > = {
    gold: {
      outer: '#FFC928',
      inner: '#FFFBEB',
      ribbon: '#2196F3',
      star: '#D97706',
      label: 'GOLD',
    },
    silver: {
      outer: '#CBD5E1',
      inner: '#F8FAFC',
      ribbon: '#37B76A',
      star: '#475569',
      label: 'SILVER',
    },
    bronze: {
      outer: '#FF8A34',
      inner: '#FFF7ED',
      ribbon: '#2196F3',
      star: '#C2410C',
      label: 'BRONZE',
    },
    junior: {
      outer: '#60A5FA',
      inner: '#EFF6FF',
      ribbon: '#F15B5B',
      star: '#1D4ED8',
      label: 'JUNIOR',
    },
  };

  const c = palette[tier];

  return (
    <svg
      viewBox="0 0 140 150"
      className={size === 'sm' ? 'w-16 h-16 shrink-0' : 'w-28 h-32 sm:w-32 sm:h-36 animate-badge-reveal'}
      role="img"
      aria-label={`${c.label} Traffic Detective badge`}
    >
      {/* Ribbons */}
      <polygon points="44,92 30,142 54,128 66,144 70,96" fill={c.ribbon} stroke="#16243E" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="96,92 110,142 86,128 74,144 70,96" fill={c.ribbon} stroke="#16243E" strokeWidth="3" strokeLinejoin="round" />
      {/* Medal Outer Ring */}
      <circle cx="70" cy="60" r="48" fill={c.outer} stroke="#16243E" strokeWidth="4.5" />
      <circle cx="70" cy="60" r="37" fill={c.inner} stroke="#16243E" strokeWidth="3" />
      {/* Center Star */}
      <polygon
        points="70,31 78,49 98,51 83,64 87,83 70,73 53,83 57,64 42,51 62,49"
        fill={c.outer}
        stroke={c.star}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
};
