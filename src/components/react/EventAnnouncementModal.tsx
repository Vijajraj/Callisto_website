/**
 * =====================================================================
 * CALLISTO DEEP SPACE OBSERVATORY & ASTRODYNAMICS ENGINE
 * =====================================================================
 * Architect & Developer: vijayraj.s
 * GitHub Profile: https://github.com/Vijajraj
 * Repository: https://github.com/Vijajraj/Callisto_website
 * =====================================================================
 */

import React, { useState, useEffect } from 'react';
import { playTelemetryBeep } from '../../lib/audio';

const STORAGE_KEY = 'callisto-banner-beyond-orbit-2026-dismissed';
const REGISTRATION_URL = 'https://qrfy.io/ouEUAsHFor';
const EVENT_DOSSIER_URL = '/events/beyond-orbit-space-law-ai-governance';

export default function EventAnnouncementModal(): React.ReactElement | null {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(STORAGE_KEY);
      if (dismissed === 'true') return;
    } catch {
      // localStorage fallback
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    playTelemetryBeep(680, 0.05);
    setIsOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // ignore storage errors
    }
  };

  if (!isOpen) return null;

  return (
    <aside
      className="callisto-event-banner"
      role="region"
      aria-label="Upcoming Webinar Announcement"
    >
      <button
        type="button"
        className="callisto-banner-close"
        onClick={handleClose}
        aria-label="Dismiss webinar announcement"
      >
        &times;
      </button>

      <div className="callisto-banner-row">
        <a href={EVENT_DOSSIER_URL} className="callisto-banner-thumb-link" onClick={handleClose}>
          <img
            src="/beyond-orbit-webinar.jpg"
            alt="Beyond Orbit: Space Law & AI Governance Webinar Poster"
            className="callisto-banner-poster"
          />
        </a>

        <div className="callisto-banner-body">
          <div className="banner-badge-row">
            <span className="banner-live-dot" aria-hidden="true" />
            <span className="banner-badge-text">UPCOMING WEBINAR &bull; DEC 3, 2026</span>
          </div>

          <h2 className="banner-title">Beyond Orbit: Space Law &amp; AI Governance</h2>

          <p className="banner-meta">
            7:00 PM &ndash; 8:30 PM IST &bull; Online &bull; Ms. Laura Roschelle
          </p>

          <div className="banner-actions">
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="banner-btn-register"
              onClick={() => playTelemetryBeep(960, 0.06)}
            >
              <span>Register Now</span>
              <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              </svg>
            </a>

            <a
              href={EVENT_DOSSIER_URL}
              className="banner-btn-details"
              onClick={handleClose}
            >
              <span>Event Details</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .callisto-event-banner {
          position: fixed;
          right: 1.25rem;
          bottom: 1.25rem;
          z-index: 900;
          width: min(440px, calc(100vw - 2rem));
          background: rgba(11, 17, 32, 0.96);
          border: 1px solid rgba(56, 189, 248, 0.45);
          border-radius: 14px;
          padding: 0.95rem 1rem;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.75), 0 0 24px rgba(56, 189, 248, 0.16);
          backdrop-filter: blur(10px);
          animation: bannerSlideIn 0.25s ease-out;
        }

        @keyframes bannerSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .callisto-banner-close {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1px solid rgba(148, 163, 184, 0.35);
          background: rgba(15, 23, 42, 0.9);
          color: #f8fafc;
          font-size: 1.15rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .callisto-banner-close:hover {
          background: #38bdf8;
          color: #0b1120;
          border-color: #38bdf8;
        }

        .callisto-banner-row {
          display: flex;
          align-items: center;
          gap: 0.9rem;
        }

        .callisto-banner-thumb-link {
          flex-shrink: 0;
          display: block;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid rgba(56, 189, 248, 0.3);
        }

        .callisto-banner-poster {
          width: 78px;
          height: 98px;
          object-fit: cover;
          display: block;
        }

        .callisto-banner-body {
          flex: 1;
          min-width: 0;
          padding-right: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .banner-badge-row {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .banner-live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4ade80;
          flex-shrink: 0;
        }

        .banner-badge-text {
          font-family: var(--font-mono, monospace);
          font-size: 0.72rem;
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.05em;
        }

        .banner-title {
          font-family: var(--font-display, sans-serif);
          font-size: 1rem;
          font-weight: 700;
          line-height: 1.25;
          color: #f8fafc;
          margin: 0;
        }

        .banner-meta {
          font-size: 0.8rem;
          color: #cbd5e1;
          line-height: 1.35;
          margin: 0;
        }

        .banner-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.25rem;
        }

        .banner-btn-register {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.45rem 0.85rem;
          border-radius: 6px;
          background: #38bdf8;
          color: #0b1120;
          font-family: var(--font-mono, monospace);
          font-size: 0.75rem;
          font-weight: 800;
          text-decoration: none;
        }

        .banner-btn-details {
          display: inline-flex;
          align-items: center;
          padding: 0.45rem 0.75rem;
          border-radius: 6px;
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(56, 189, 248, 0.4);
          color: #f8fafc;
          font-family: var(--font-mono, monospace);
          font-size: 0.75rem;
          font-weight: 600;
          text-decoration: none;
        }

        @media (max-width: 640px) {
          .callisto-event-banner {
            left: 0.75rem;
            right: 0.75rem;
            bottom: 0.75rem;
            width: auto;
            padding: 0.8rem 0.85rem;
          }

          .callisto-banner-poster {
            width: 64px;
            height: 80px;
          }

          .banner-title {
            font-size: 0.92rem;
          }
        }
      `}</style>
    </aside>
  );
}
