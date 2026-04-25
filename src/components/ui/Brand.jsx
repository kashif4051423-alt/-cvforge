import React from 'react';
import { useNavigate } from 'react-router-dom';

// Single source of truth for the kashCVBuilder brand mark.
// size: 'sm' | 'md' | 'lg'
export default function Brand({ size = 'md', linkTo = '/', className = '', onClick }) {
  const navigate = useNavigate();

  const sizes = {
    sm: { icon: 14, text: 'text-sm',   pad: 'p-1',   gap: 'gap-1.5' },
    md: { icon: 17, text: 'text-base', pad: 'p-1.5', gap: 'gap-2'   },
    lg: { icon: 22, text: 'text-xl',   pad: 'p-2',   gap: 'gap-2.5' },
  };
  const s = sizes[size] || sizes.md;

  const handleClick = () => {
    if (onClick) { onClick(); return; }
    navigate(linkTo);
  };

  return (
    <button
      onClick={handleClick}
      className={`flex items-center ${s.gap} group focus:outline-none cursor-pointer select-none ${className}`}
      aria-label="kashCVBuilder — go to home"
      title="Go to home"
    >
      <span
        className={`${s.pad} rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:shadow-lg`}
        style={{ background: 'linear-gradient(135deg, #2563EB, #1E3A8A)' }}
      >
        <svg width={s.icon} height={s.icon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 4v16M6 12l8-8M6 12l8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={`font-extrabold tracking-tight text-slate-900 dark:text-white ${s.text} leading-none transition-colors duration-200 group-hover:text-blue-600 dark:group-hover:text-blue-400`}>
        kash<span style={{ color: '#2563EB' }}>CV</span>Builder
      </span>
    </button>
  );
}
