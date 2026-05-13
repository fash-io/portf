import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, BORDER, MID, skills } from "../constants";

export default function SkillsSection() {
  const containerRef = useRef(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  useGSAP(() => {
    gsap.set(containerRef.current?.querySelectorAll("[data-skill-item]"), {
      opacity: 0,
      y: 20,
    });

    const skilsTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 50%",
        once: true,
      },
    });

    skilsTl.to(containerRef.current?.querySelectorAll("[data-skill-item]"), {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
    });
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        borderBottom: `1px solid ${BLACK}`,
      }}
    >
      <div
        style={{
          padding: "5rem 3rem",
          borderRight: `1px solid ${BLACK}`,
        }}
      >
        <div
          className="pix"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: MID,
            marginBottom: "2rem",
          }}
        >
          04 / Training.tsx
        </div>
        <div
          className="font-heading"
          style={{
            fontSize: "clamp(3rem, 6vw, 7rem)",
            lineHeight: 0.9,
            textTransform: "uppercase",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
          }}
        >
          <div>
            SKILLS
            <br />
            &amp;
            <br />
            TOOLS.
          </div>
          <div className="rotate-12 hover:scale-150 hover:rotate-0 duration-300 w-fit mx-auto group">
            <img
              src="/jack.png"
              style={{
                width: "15rem",
              }}
              className="object-cover"
            />
            <img
              src="/jack_color.png"
              style={{
                width: "15rem",
              }}
              className="object-cover absolute inset-0 group-hover:opacity-100 opacity-0 duration-300"
            />
          </div>
          <span
            style={{
              textAlign: "right",
              display: "block",
              color: "transparent",
              WebkitTextStroke: `${isMobile ? "1" : "2"}px ${BLACK}`,
              overflow: "hidden",
            }}
          >
            JACK OF <br /> ALL <br /> TRADES
          </span>
        </div>
      </div>

      <div style={{ padding: "5rem 3rem" }}>
        {skills.map((s, i) => (
          <div
            key={i}
            data-skill-item
            style={{
              padding: "2.5rem 0",
              borderBottom: i !== skills.length - 1 ? `1px solid` : "none",
              borderColor: BORDER,
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "2rem",
              alignItems: "center",
              position: "relative",
              overflow: "hidden",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, {
                backgroundColor: "rgba(0,0,0,0.02)",
                paddingLeft: "1rem",
                duration: 0.3,
              });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, {
                backgroundColor: "transparent",
                paddingLeft: 0,
                duration: 0.3,
              });
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(1.5rem, 3vw, 3rem)",
                  lineHeight: 1,
                  textTransform: "uppercase",
                }}
              >
                {s.name}
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "0.7rem",
                  color: MID,
                  marginTop: "0.5rem",
                  letterSpacing: "0.08em",
                }}
              >
                {s.sub}
              </div>
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "1.2rem",
                color: MID,
              }}
            >
              ↗
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
