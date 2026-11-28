import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';
import { HelpCircle } from 'lucide-react';
import { useTheme } from '../context/DashboardContext';

/**
 * High-contrast, tap- and keyboard-friendly plain-English helper tooltip.
 * Renders via a React Portal into document.body with viewport clamping so it
 * is NEVER clipped by overflow:hidden cards, scrollable tables, or narrow mobile edges.
 */
export default function InfoTip({ text, label = 'More information' }) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, placement: 'top' });
  const btnRef = useRef(null);
  const tipRef = useRef(null);

  const updatePosition = useCallback(() => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const tipWidth = Math.min(280, window.innerWidth - 24);
    const halfW = tipWidth / 2;
    const rawCenter = rect.left + rect.width / 2;
    const clampedLeft = Math.max(12 + halfW, Math.min(window.innerWidth - 12 - halfW, rawCenter));

    // Prefer placing above the trigger; flip below if near the top of the viewport
    const spaceAbove = rect.top;
    const placement = spaceAbove > 110 ? 'top' : 'bottom';
    const top = placement === 'top' ? rect.top - 8 : rect.bottom + 8;

    setCoords({ top, left: clampedLeft, placement, width: tipWidth });
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const handleOutside = (e) => {
      if (
        btnRef.current && !btnRef.current.contains(e.target) &&
        tipRef.current && !tipRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleScrollOrResize = () => updatePosition();

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleEsc);
    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleEsc);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [open, updatePosition]);

  const isDark = theme === 'dark';

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle' }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        ref={btnRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        style={{
          background: open
            ? 'rgba(56, 189, 248, 0.25)'
            : isDark
            ? 'rgba(99, 102, 241, 0.22)'
            : 'rgba(79, 70, 229, 0.12)',
          border: `1px solid ${open ? '#38bdf8' : isDark ? 'rgba(129, 140, 248, 0.45)' : 'rgba(79, 70, 229, 0.35)'}`,
          padding: '2px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: open ? '#38bdf8' : isDark ? '#c7d2fe' : '#4338ca',
          cursor: 'pointer',
          minWidth: '22px',
          minHeight: '22px',
          borderRadius: '999px',
          flexShrink: 0,
          transition: 'all 0.15s ease',
        }}
      >
        <HelpCircle size={13} strokeWidth={2.4} aria-hidden="true" />
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={tipRef}
            role="tooltip"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              transform: coords.placement === 'top' ? 'translate(-50%, -100%)' : 'translate(-50%, 0)',
              width: `${coords.width || 270}px`,
              padding: '12px 14px',
              borderRadius: '12px',
              background: isDark ? '#0f172a' : '#ffffff',
              border: `1.5px solid ${isDark ? '#38bdf8' : '#4f46e5'}`,
              boxShadow: isDark
                ? '0 16px 36px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(56, 189, 248, 0.25)'
                : '0 14px 32px rgba(15, 23, 42, 0.18)',
              color: isDark ? '#f8fafc' : '#0f172a',
              fontSize: '0.8rem',
              fontWeight: '500',
              lineHeight: '1.5',
              textTransform: 'none',
              letterSpacing: 'normal',
              zIndex: 999999,
              whiteSpace: 'normal',
              pointerEvents: 'auto',
            }}
          >
            {text}
          </div>,
          document.body
        )}
    </span>
  );
}

InfoTip.propTypes = {
  text: PropTypes.string.isRequired,
  label: PropTypes.string,
};
