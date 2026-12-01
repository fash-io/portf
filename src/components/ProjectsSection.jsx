import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ScrollSmoother } from "gsap/all";
import {
  BLACK,
  WHITE,
  MID,
  BORDER,
  WHITE_HOVER,
  projects,
} from "../constants";

const Arrow = ({ size = 18 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M16.5 7.5L6 18" />
    <path
      d="M8 6.18791C8 6.18791 16.0479 5.50949 17.2692 6.73079C18.4906 7.95209 17.812 16 17.812 16"
      strokeLinejoin="round"
    />
  </svg>
);

const stackPreview = (p) =>
  [...(p.stack?.Frontend ?? []), ...(p.stack?.Backend ?? [])]
    .slice(0, 4)
    .join(" · ");

const Cover = ({ p, lazy = true }) => (
  <div className={`wk-cover wk-cover--${p.coverType}`}>
    {p.coverType === "app" ? (
      <div className="wk-device">
        <img
          src={p.cover}
          alt={`${p.title} preview`}
          loading={lazy ? "lazy" : "eager"}
        />
      </div>
    ) : (
      <img
        src={p.cover}
        alt={`${p.title} preview`}
        loading={lazy ? "lazy" : "eager"}
      />
    )}
  </div>
);

export default function ProjectsSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);

  const active = openIndex === null ? null : projects[openIndex];

  useEffect(() => {
    if (openIndex === null) return;

    triggerRef.current = document.activeElement;
    const smoother = ScrollSmoother.get?.();
    smoother?.paused(true);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      smoother?.paused(false);
      triggerRef.current?.focus?.();
    };
  }, [openIndex]);

  return (
    <section id="projects" className="wk-sec">
      <div className="wk-header">
        <div>
          <div className="wk-eyebrow">03 / Selected Work</div>
          <h1 className="wk-h1">
            Selected <span className="wk-outline">Work.</span>
          </h1>
        </div>
        <div className="wk-count">
          {String(projects.length).padStart(2, "0")} Projects
        </div>
      </div>

      <div className="wk-grid">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className="wk-card"
            onClick={() => setOpenIndex(i)}
            aria-haspopup="dialog"
          >
            <Cover p={p} />

            <div className="wk-meta">
              <span className="wk-num">{p.num}</span>
              <span>{p.kind}</span>
              <span className="wk-year">{p.year}</span>
            </div>

            <h3 className="wk-title">{p.title}</h3>
            <p className="wk-headline">{p.headline}</p>

            <div className="wk-foot">
              <span className="wk-stackline">{stackPreview(p)}</span>
              <span className="wk-cta">
                View case study <Arrow size={15} />
              </span>
            </div>
          </button>
        ))}
      </div>

      {active &&
        createPortal(
          <div
            className="wk-overlay"
            role="presentation"
            onClick={() => setOpenIndex(null)}
          >
            <div
              className="wk-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="wk-modal-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="wk-modal-bar">
                <span className="wk-eyebrow" style={{ margin: 0 }}>
                  {active.num} / Case study
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="wk-close"
                  onClick={() => setOpenIndex(null)}
                  aria-label="Close case study"
                >
                  Close
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <div className="wk-modal-scroll">
                <div className="wk-modal-inner">
                  <div className="wk-meta">
                    <span className="wk-num">{active.num}</span>
                    <span>{active.kind}</span>
                    <span className="wk-year">{active.year}</span>
                  </div>

                  <h2 id="wk-modal-title" className="wk-mtitle">
                    {active.title}
                  </h2>
                  <p className="wk-mheadline">{active.headline}</p>

                  <div className="wk-mbody">
                    <div className="wk-mcover">
                      <Cover p={active} lazy={false} />
                      <p className="wk-mrole">
                        {active.role} · {active.year}
                      </p>

                      {active.links?.length ? (
                        <div className="wk-links">
                          {active.links.map((l) => (
                            <a
                              key={l.href}
                              className={`wk-link wk-link--${l.kind}`}
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {l.label}
                              <Arrow size={14} />
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="wk-info">
                      <h4>What I built</h4>
                      <ul>
                        {active.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>

                      {Object.entries(active.stack).map(([group, items]) => (
                        <div className="wk-stackgroup" key={group}>
                          <span className="wk-stacklabel">{group}</span>
                          <div className="wk-chips">
                            {items.map((item) => (
                              <span className="wk-chip" key={item}>
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}

                      {active.backend && (
                        <div className="wk-callout">
                          <span className="wk-callout-label">
                            Backend · {active.backend.label}
                          </span>
                          <p>{active.backend.body}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

      <style>{`
        .wk-sec { color: ${BLACK}; }

        .wk-header {
          padding: 5rem 3rem 3rem;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
          border-bottom: 1px solid ${BLACK};
        }
        .wk-eyebrow {
          font-family: 'Space Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: ${MID};
          margin-bottom: 1rem;
        }
        .wk-h1 {
          font-family: 'mileast', sans-serif;
          font-weight: 400;
          text-transform: uppercase;
          line-height: 0.88;
          margin: 0;
          font-size: clamp(3.5rem, 9vw, 8rem);
        }
        .wk-h1 .wk-outline {
          color: transparent;
          -webkit-text-stroke: 1.5px ${BLACK};
        }
        .wk-count {
          font-family: 'Space Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: ${MID};
          white-space: nowrap;
          padding-bottom: 0.6rem;
        }

        .wk-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .wk-card {
          appearance: none;
          -webkit-appearance: none;
          background: transparent;
          border: none;
          margin: 0;
          font: inherit;
          color: inherit;
          width: 100%;
          min-width: 0;
          cursor: pointer;
          text-align: left;
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          padding: 2.5rem 3rem;
          border-bottom: 1px solid ${BLACK};
          transition: background 0.35s ease;
          animation: wkCardIn 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes wkCardIn {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: none; }
        }
        .wk-card:nth-child(2) { animation-delay: 0.06s; }
        .wk-card:nth-child(3) { animation-delay: 0.12s; }
        .wk-card:nth-child(4) { animation-delay: 0.18s; }
        .wk-card:nth-child(5) { animation-delay: 0.24s; }
        .wk-card:nth-child(odd) {
          border-right: 1px solid ${BLACK};
        }
        .wk-card:hover {
          background: ${WHITE_HOVER};
        }
        .wk-card:focus-visible {
          outline: 2px solid ${BLACK};
          outline-offset: -4px;
        }

        .wk-cover {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #e9e6df;
          border: 1px solid rgba(10, 10, 10, 0.14);
        }
        .wk-cover img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .wk-card:hover .wk-cover img {
          transform: scale(1.045);
        }
        .wk-cover--app {
          background: linear-gradient(165deg, #efece5 0%, #e2ded4 60%, #d6d2c7 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .wk-device {
          position: relative;
          height: 84%;
          aspect-ratio: 9 / 19.5;
          border-radius: 16px;
          border: 5px solid #1a1a1a;
          overflow: hidden;
          background: #0a0a0a;
          box-shadow: 0 20px 55px rgba(0, 0, 0, 0.22);
        }
        .wk-device img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }

        .wk-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: ${MID};
        }
        .wk-meta .wk-num {
          color: ${BLACK};
        }
        .wk-meta .wk-year {
          margin-left: auto;
        }

        .wk-title {
          font-family: 'Bebas Neue', sans-serif;
          font-weight: 400;
          font-size: clamp(1.9rem, 3.4vw, 2.9rem);
          line-height: 0.95;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          margin: 0;
          color: ${BLACK};
        }
        .wk-headline {
          font-family: 'DM Serif Display', serif;
          font-style: italic;
          font-size: clamp(1rem, 1.4vw, 1.2rem);
          line-height: 1.45;
          color: #2a2a2a;
          margin: 0;
          max-width: 46ch;
        }

        .wk-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-top: auto;
          padding-top: 0.4rem;
        }
        .wk-stackline {
          font-family: 'Space Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: ${MID};
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .wk-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          flex-shrink: 0;
          font-family: 'Space Mono', monospace;
          font-size: 0.64rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: ${BLACK};
          border-bottom: 1px solid transparent;
          transition: border-color 0.25s ease, gap 0.25s ease;
        }
        .wk-card:hover .wk-cta {
          border-color: ${BLACK};
          gap: 0.7rem;
        }

        /* Modal */
        .wk-overlay {
          position: fixed;
          inset: 0;
          z-index: 30000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          background: rgba(10, 10, 10, 0.55);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }
        .wk-modal {
          display: flex;
          flex-direction: column;
          width: min(1040px, 100%);
          max-height: 88vh;
          background: ${WHITE};
          border: 1px solid ${BLACK};
          box-shadow: 0 40px 120px rgba(0, 0, 0, 0.4);
          animation: wkModalIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes wkModalIn {
          from { opacity: 0; transform: translateY(24px) scale(0.985); }
          to { opacity: 1; transform: none; }
        }
        .wk-modal-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid ${BORDER};
          background: ${WHITE};
          flex-shrink: 0;
        }
        .wk-close {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: transparent;
          border: 1px solid rgba(10, 10, 10, 0.3);
          border-radius: 999px;
          padding: 0.4rem 0.85rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: ${BLACK};
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .wk-close:hover {
          background: ${BLACK};
          color: ${WHITE};
        }
        .wk-modal-scroll {
          overflow: auto;
        }
        .wk-modal-inner {
          padding: 2rem 2.5rem 3rem;
        }
        .wk-mtitle {
          font-family: 'mileast', sans-serif;
          font-weight: 400;
          text-transform: uppercase;
          font-size: clamp(2.6rem, 6vw, 5rem);
          line-height: 0.88;
          margin: 0.9rem 0 0;
          color: ${BLACK};
        }
        .wk-mheadline {
          font-family: 'DM Serif Display', serif;
          font-style: italic;
          font-size: clamp(1.05rem, 1.7vw, 1.4rem);
          line-height: 1.45;
          color: #2a2a2a;
          max-width: 60ch;
          margin: 0.9rem 0 0;
        }
        .wk-mbody {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          align-items: start;
          margin-top: 2rem;
        }
        .wk-mcover .wk-cover {
          aspect-ratio: 16 / 11;
        }
        .wk-mrole {
          margin: 0.9rem 0 0;
          font-family: 'Space Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: ${MID};
        }
        .wk-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-top: 1.1rem;
        }
        .wk-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 1rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          border: 1px solid ${BLACK};
          color: ${BLACK};
          background: transparent;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .wk-link:hover {
          transform: translateY(-1px);
        }
        .wk-link--repo:hover {
          background: ${BLACK};
          color: ${WHITE};
        }
        .wk-link--live {
          background: ${BLACK};
          color: ${WHITE};
        }
        .wk-link--live:hover {
          background: #1f1f1f;
        }
        .wk-info h4 {
          font-family: 'Space Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: ${MID};
          margin: 0 0 0.9rem;
        }
        .wk-info ul {
          list-style: none;
          margin: 0 0 1.5rem;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .wk-info li {
          display: flex;
          gap: 0.65rem;
          font-size: 0.95rem;
          line-height: 1.5;
          color: #2a2a2a;
        }
        .wk-info li::before {
          content: '—';
          color: ${MID};
          flex-shrink: 0;
        }
        .wk-stackgroup {
          display: flex;
          gap: 1rem;
          padding: 0.65rem 0;
          border-top: 1px solid ${BORDER};
        }
        .wk-stacklabel {
          width: 5.5rem;
          flex-shrink: 0;
          padding-top: 0.25rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: ${MID};
        }
        .wk-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
        .wk-chip {
          font-family: 'Space Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.04em;
          padding: 0.28rem 0.6rem;
          border: 1px solid rgba(10, 10, 10, 0.25);
          border-radius: 999px;
          color: ${BLACK};
        }
        .wk-callout {
          margin-top: 1.5rem;
          padding: 1.3rem 1.5rem;
          background: ${BLACK};
          color: ${WHITE};
        }
        .wk-callout-label {
          display: block;
          font-family: 'Space Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #cdc9bf;
          margin-bottom: 0.65rem;
        }
        .wk-callout p {
          margin: 0;
          font-size: 0.92rem;
          line-height: 1.6;
          color: #e9e6df;
        }

        @media (max-width: 900px) {
          .wk-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .wk-card:nth-child(odd) {
            border-right: none;
          }
          .wk-card {
            padding: 2rem 1.5rem;
          }
          .wk-header {
            padding: 4rem 1.5rem 2.5rem;
          }
        }
        @media (max-width: 780px) {
          .wk-overlay {
            padding: 0;
            align-items: stretch;
          }
          .wk-modal {
            max-height: 100dvh;
            height: 100dvh;
            width: 100%;
            border: none;
          }
          .wk-mbody {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .wk-modal-inner {
            padding: 1.5rem 1.5rem 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}
