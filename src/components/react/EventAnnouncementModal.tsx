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

const STORAGE_KEY = 'callisto-popup-beyond-orbit-2026-dismissed';
const REGISTRATION_URL = 'https://qrfy.io/ouEUAsHFor';
const EVENT_DOSSIER_URL = '/events/beyond-orbit-space-law-ai-governance';

export default function EventAnnouncementModal(): React.ReactElement | null {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      if (dismissed === 'true') return;
    } catch {
      // sessionStorage fallback
    }

    // Wait briefly so initial page/loader settles cleanly
    const isHome = window.location.pathname === '/' || window.location.pathname === '/index.html';
    const delay = isHome ? 1600 : 450;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, delay);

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
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // ignore storage errors
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="callisto-popup-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-event-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="callisto-popup-card">
        <button
          type="button"
          className="callisto-popup-close"
          onClick={handleClose}
          aria-label="Close webinar announcement"
        >
          &times;
        </button>

        <div className="callisto-popup-grid">
          <div className="callisto-popup-poster-col">
            <img
              src="/beyond-orbit-webinar.jpg"
              alt="Beyond Orbit: Space Law & AI Governance Webinar Poster"
              className="callisto-popup-poster"
            />
          </div>

          <div className="callisto-popup-info-col">
            <div className="popup-badge-row">
              <span className="popup-live-dot" aria-hidden="true" />
              <span className="popup-badge-text">UPCOMING WEBINAR // CALLISTO CLUB</span>
            </div>

            <h2 id="popup-event-title" className="popup-title">
              Beyond Orbit: Space Law &amp; AI Governance
            </h2>

            <div className="popup-meta-list">
              <div className="popup-meta-item">
                <span className="popup-meta-key">DATE</span>
                <span className="popup-meta-val">3rd December, 2026</span>
              </div>
              <div className="popup-meta-item">
                <span className="popup-meta-key">TIME</span>
                <span className="popup-meta-val">7:00 PM &ndash; 8:30 PM IST</span>
              </div>
              <div className="popup-meta-item">
                <span className="popup-meta-key">MODE</span>
                <span className="popup-meta-val">Online Mode</span>
              </div>
              <div className="popup-meta-item">
                <span className="popup-meta-key">SPEAKER</span>
                <span className="popup-meta-val">Ms. Laura Roschelle (Federal University of Rio Grande do Norte)</span>
              </div>
            </div>

            <div className="popup-actions">
              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="popup-btn-register"
                onClick={() => playTelemetryBeep(960, 0.06)}
              >
                <span>Register Now</span>
                <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                </svg>
              </a>

              <a
                href={EVENT_DOSSIER_URL}
                className="popup-btn-dossier"
                onClick={handleClose}
              >
                <span>View Event Details</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .callisto-popup-backdrop {
          position: fixed;
          inset: 0;
          z-index: 950;
          background: rgba(2, 6, 23, 0.82);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: popupFadeIn 0.25s ease-out;
        }

        @keyframes popupFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .callisto-popup-card {
          position: relative;
          width: 100%;
          max-width: 780px;
          max-height: 92vh;
          overflow-y: auto;
          background: #0b1120;
          border: 1px solid rgba(56, 189, 248, 0.45);
          border-radius: 16px;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.85), 0 0 32px rgba(56, 189, 248, 0.2);
          animation: popupSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes popupSlideUp {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .callisto-popup-close {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          z-index: 10;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(148, 163, 184, 0.35);
          background: rgba(15, 23, 42, 0.9);
          color: #f8fafc;
          font-size: 1.35rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .callisto-popup-close:hover {
          background: #38bdf8;
          color: #0b1120;
          border-color: #38bdf8;
        }

        .callisto-popup-grid {
          display: grid;
          grid-template-columns: 300px 1fr;
        }

        .callisto-popup-poster-col {
          background: #020617;
          display: flex;
          align-items: center;
          justify-content: center;
          border-right: 1px solid rgba(56, 189, 248, 0.2);
        }

        .callisto-popup-poster {
          width: 100%;
          height: auto;
          max-height: 460px;
          object-fit: contain;
          display: block;
        }

        .callisto-popup-info-col {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1rem;
        }

        .popup-badge-row {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          align-self: flex-start;
          padding: 0.3rem 0.65rem;
          border-radius: 999px;
          background: rgba(56, 189, 248, 0.14);
          border: 1px solid rgba(56, 189, 248, 0.35);
        }

        .popup-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px #4ade80;
        }

        .popup-badge-text {
          font-family: var(--font-mono, monospace);
          font-size: 0.68rem;
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.08em;
        }

        .popup-title {
          font-family: var(--font-display, sans-serif);
          font-size: 1.55rem;
          font-weight: 700;
          line-height: 1.2;
          color: #f8fafc;
          margin: 0;
        }

        .popup-meta-list {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(148, 163, 184, 0.18);
          border-radius: 10px;
          padding: 0.9rem 1rem;
        }

        .popup-meta-item {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
        }

        .popup-meta-key {
          font-family: var(--font-mono, monospace);
          font-size: 0.62rem;
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.08em;
        }

        .popup-meta-val {
          font-size: 0.875rem;
          color: #e2e8f0;
          font-weight: 500;
        }

        .popup-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 0.25rem;
        }

        .popup-btn-register {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.7rem 1.25rem;
          border-radius: 8px;
          background: #38bdf8;
          color: #0b1120;
          font-family: var(--font-mono, monospace);
          font-size: 0.8125rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .popup-btn-register:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(56, 189, 248, 0.35);
        }

        .popup-btn-dossier {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.7rem 1.15rem;
          border-radius: 8px;
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(56, 189, 248, 0.4);
          color: #f8fafc;
          font-family: var(--font-mono, monospace);
          font-size: 0.8125rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .popup-btn-dossier:hover {
          border-color: #38bdf8;
          color: #38bdf8;
        }

        @media (max-width: 700px) {
          .callisto-popup-grid {
            grid-template-columns: 1fr;
          }

          .callisto-popup-poster-col {
            border-right: none;
            border-bottom: 1px solid rgba(56, 189, 248, 0.2);
          }

          .callisto-popup-poster {
            max-height: 260px;
            object-fit: contain;
          }

          .callisto-popup-info-col {
            padding: 1.25rem;
          }

          .popup-title {
            font-size: 1.25rem;
          }

          .popup-btn-register,
          .popup-btn-dossier {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
