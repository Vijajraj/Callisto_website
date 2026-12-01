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
  const [isOpen, setIsOpen] = useState<boolean>(true);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(STORAGE_KEY);
      if (dismissed === 'true') {
        setIsOpen(false);
      }
    } catch {
      // localStorage fallback
    }
  }, []);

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
    <section
      className="callisto-event-banner-wrap"
      aria-label="Upcoming Webinar Announcement"
    >
      <div className="callisto-event-banner">
        <button
          type="button"
          className="callisto-banner-close"
          onClick={handleClose}
          aria-label="Dismiss webinar announcement"
        >
          &times;
        </button>

        <div className="callisto-banner-row">
          <a href={EVENT_DOSSIER_URL} className="callisto-banner-thumb-link">
            <img
              src="/beyond-orbit-webinar.jpg"
              alt="Beyond Orbit: Space Law & AI Governance Webinar Poster"
              className="callisto-banner-poster"
            />
          </a>

          <div className="callisto-banner-body">
            <div className="banner-badge-row">
              <span className="banner-live-dot" aria-hidden="true" />
              <span className="banner-badge-text">UPCOMING WEBINAR &bull; 3RD DECEMBER, 2026</span>
            </div>

            <h2 className="banner-title">Beyond Orbit: Space Law &amp; AI Governance</h2>

            <p className="banner-meta">
              7:00 PM &ndash; 8:30 PM IST &bull; Online Mode &bull; Speaker: Ms. Laura Roschelle (Federal University of Rio Grande do Norte)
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
              >
                <span>Event Details</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .callisto-event-banner-wrap {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1.5rem 1rem 0;
          position: relative;
          z-index: 6;
        }

        @media (min-width: 768px) {
          .callisto-event-banner-wrap {
            padding: 2rem 2rem 0;
          }
        }

        .callisto-event-banner {
          position: relative;
          background: rgba(11, 17, 32, 0.94);
          border: 1px solid rgba(56, 189, 248, 0.42);
          border-radius: 14px;
          padding: 1rem 1.25rem;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
        }

        .callisto-banner-close {
          position: absolute;
          top: 0.6rem;
          right: 0.6rem;
          width: 30px;
          height: 30px;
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
          gap: 1.15rem;
        }

        .callisto-banner-thumb-link {
          flex-shrink: 0;
          display: block;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid rgba(56, 189, 248, 0.3);
        }

        .callisto-banner-poster {
          width: 84px;
          height: 105px;
          object-fit: cover;
          display: block;
        }

        .callisto-banner-body {
          flex: 1;
          min-width: 0;
          padding-right: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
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
          font-size: 0.75rem;
          font-weight: 700;
          color: #38bdf8;
          letter-spacing: 0.05em;
        }

        .banner-title {
          font-family: var(--font-display, sans-serif);
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1.25;
          color: #f8fafc;
          margin: 0;
        }

        .banner-meta {
          font-size: 0.875rem;
          color: #cbd5e1;
          line-height: 1.4;
          margin: 0;
        }

        .banner-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-top: 0.25rem;
        }

        .banner-btn-register {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.5rem 0.95rem;
          border-radius: 6px;
          background: #38bdf8;
          color: #0b1120;
          font-family: var(--font-mono, monospace);
          font-size: 0.78rem;
          font-weight: 800;
          text-decoration: none;
        }

        .banner-btn-details {
          display: inline-flex;
          align-items: center;
          padding: 0.5rem 0.85rem;
          border-radius: 6px;
          background: rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(56, 189, 248, 0.4);
          color: #f8fafc;
          font-family: var(--font-mono, monospace);
          font-size: 0.78rem;
          font-weight: 600;
          text-decoration: none;
        }

        @media (max-width: 640px) {
          .callisto-banner-row {
            flex-direction: column;
            align-items: flex-start;
          }

          .callisto-banner-poster {
            width: 72px;
            height: 90px;
          }

          .banner-title {
            font-size: 1.05rem;
          }
        }
      `}</style>
    </section>
  );
}
