import React from 'react';

const CONFETTI_PIECES = [
  { left: '8%', color: '#2196F3', delay: '0ms', dx: '-18px', rot: '220deg' },
  { left: '16%', color: '#FFC928', delay: '80ms', dx: '14px', rot: '-260deg' },
  { left: '24%', color: '#37B76A', delay: '40ms', dx: '-10px', rot: '180deg' },
  { left: '33%', color: '#FF8A34', delay: '120ms', dx: '22px', rot: '-210deg' },
  { left: '42%', color: '#F15B5B', delay: '20ms', dx: '-16px', rot: '250deg' },
  { left: '51%', color: '#2196F3', delay: '90ms', dx: '12px', rot: '-190deg' },
  { left: '60%', color: '#FFC928', delay: '50ms', dx: '-20px', rot: '280deg' },
  { left: '69%', color: '#37B76A', delay: '110ms', dx: '16px', rot: '-240deg' },
  { left: '78%', color: '#FF8A34', delay: '30ms', dx: '-12px', rot: '210deg' },
  { left: '87%', color: '#F15B5B', delay: '70ms', dx: '18px', rot: '-230deg' },
  { left: '93%', color: '#2196F3', delay: '130ms', dx: '-14px', rot: '190deg' },
];

export const ConfettiBurst: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-48 overflow-hidden no-print"
      aria-hidden="true"
    >
      {CONFETTI_PIECES.map((piece, idx) => (
        <span
          key={idx}
          className="animate-confetti-piece absolute top-2 w-3 h-3 rounded-sm"
          style={
            {
              left: piece.left,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              '--confetti-dx': piece.dx,
              '--confetti-rot': piece.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
