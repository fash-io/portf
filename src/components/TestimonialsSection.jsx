import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, MID, testimonials } from "../constants";

export default function  TestimonialsSection() {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.from(ref.current.querySelectorAll("[data-testimonial]"), {
      opacity: 0,
      y: 36,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 70%",
        once: true,
      },
    });
  }, []);

  if (!testimonials.length) return null;

  return (
    <section id="testimonials" ref={ref} className="ts-sec">
      <div className="ts-head">
        <div className="ts-eyebrow">04 / Testimonials</div>
        <h1 className="ts-h1">
          Kind <span className="ts-outline">words.</span>
        </h1>
        <p className="ts-note">From people I've built and shipped with.</p>
      </div>

      <div className="ts-grid">
        {testimonials.map((t, i) => (
          <figure className="ts-card" data-testimonial key={i}>
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="ts-cap">
              <span className="ts-name">{t.name}</span>
              <span className="ts-role">{t.role}</span>
              {t.draft && <span className="ts-draft">Draft</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      <style>{`
        .ts-sec {
          border-bottom: 1px solid ${BLACK};
        }
        .ts-head {
          padding: 5rem 3rem 3rem;
        }
        .ts-eyebrow {
          font-family: 'Space Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: ${MID};
          margin-bottom: 1rem;
        }
        .ts-h1 {
          font-family: 'mileast', sans-serif;
          font-weight: 400;
          text-transform: uppercase;
          line-height: 0.88;
          margin: 0;
          font-size: clamp(3rem, 8vw, 7rem);
        }
        .ts-outline {
          color: transparent;
          -webkit-text-stroke: 1.5px ${BLACK};
        }
        .ts-note {
          font-family: 'DM Serif Display', serif;
          font-style: italic;
          font-size: clamp(1rem, 1.4vw, 1.2rem);
          color: #2a2a2a;
          margin: 1.2rem 0 0;
        }

        .ts-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .ts-card {
          margin: 0;
          padding: 3rem;
          border-top: 1px solid ${BLACK};
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          justify-content: space-between;
          min-width: 0;
        }
        .ts-card + .ts-card {
          border-left: 1px solid ${BLACK};
        }
        .ts-card blockquote {
          margin: 0;
          font-family: 'DM Serif Display', serif;
          font-style: italic;
          font-size: clamp(1.15rem, 1.8vw, 1.5rem);
          line-height: 1.6;
          color: #2a2a2a;
          max-width: 52ch;
        }
        .ts-cap {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem 0.9rem;
        }
        .ts-name {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.2rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: ${BLACK};
        }
        .ts-role {
          font-family: 'Space Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: ${MID};
        }
        .ts-draft {
          font-family: 'Space Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: ${MID};
          border: 1px dashed rgba(10, 10, 10, 0.35);
          border-radius: 999px;
          padding: 0.15rem 0.5rem;
        }

        @media (max-width: 900px) {
          .ts-head {
            padding: 4rem 1.5rem 2.5rem;
          }
          .ts-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .ts-card {
            padding: 2.25rem 1.5rem;
          }
          .ts-card + .ts-card {
            border-left: none;
          }
        }
      `}</style>
    </section>
  );
}
