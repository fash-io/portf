import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, MID, projects, WHITE } from "../constants";

export default function ProjectsSection() {
  const containerRef = useRef(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  useGSAP(() => {
    gsap.utils
      .toArray(containerRef.current.querySelectorAll(".project"))
      .forEach((ref) => {
        gsap.from(ref, {
          opacity: 0,
          xPercent: -20,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref,
            start: "top 50%",
          },
        });
      });
  }, []);

  return (
    <div>
      <div
        id="projects"
        style={{ padding: "5rem 3rem 0", backgroundColor: BLACK }}
      >
        <div
          className="pix"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: MID,
            marginBottom: "4rem",
          }}
        >
          02 / Projects.tsx
        </div>
        <div
          className="font-heading"
          style={{
            fontSize: "clamp(4rem, 12vw, 14rem)",
            lineHeight: 0.88,
            textTransform: "uppercase",
            borderBottom: `1px solid ${BLACK}`,
            paddingBottom: "2rem",
            color: WHITE,
          }}
        >
          SELECTED
          <br />
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: `1.5px ${WHITE}`,
            }}
          >
            WORK.
          </span>
        </div>
      </div>
      <div ref={containerRef}>
        {projects.map((p) => (
          <div
            key={p.num}
            data-project
            className="project"
            style={{
              display: "grid",
              gridTemplateColumns: "80px 1fr auto",
              alignItems: "start",
              gap: isMobile ? "0rem" : "5rem",
              padding: "4rem 3rem",
              borderBottom: `1px solid ${BLACK}`,
              position: "relative",
              overflow: "hidden",
              transition: "background 0.3s",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, {
                backgroundColor: "#f0ede6",
                duration: 0.3,
              });
              gsap.to(e.currentTarget?.querySelector("[data-arrow]"), {
                opacity: 1,
                x: 0,
                duration: 0.3,
              });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, {
                backgroundColor: "transparent",
                duration: 0.3,
              });
              gsap.to(e.currentTarget?.querySelector("[data-arrow]"), {
                opacity: 0,
                x: -10,
                duration: 0.3,
              });
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                bottom: 0,
                width: "0%",
                height: "2px",
                background: BLACK,
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                color: MID,
                paddingTop: "0.5rem",
              }}
            >
              {p.num}
            </div>

            <div>
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(2.5rem, 5vw, 6rem)",
                  lineHeight: 0.92,
                  textTransform: "uppercase",
                  marginBottom: "1.5rem",
                }}
              >
                {p.title}
              </div>
              <p
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "clamp(0.95rem, 1.4vw, 1.15rem)",
                  lineHeight: 1.7,
                  color: "#3a3a3a",
                  maxWidth: 520,
                  marginBottom: "1.5rem",
                }}
              >
                {p.desc}
              </p>
              <div
                style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
              >
                {p.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "0.6rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      padding: "0.35rem 0.8rem",
                      border: `1px solid ${BLACK}`,
                      color: BLACK,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div
              data-arrow
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "3rem",
                paddingTop: "0.5rem",
                opacity: 0,
                transform: "translateX(-10px)",
              }}
            >
              →
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
