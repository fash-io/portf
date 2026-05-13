import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, MID, MIDLIGHT, WHITE } from "../constants";
import { useEffect, useState } from "react";
import { SplitText } from "gsap/all";

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const t = new Date().toLocaleTimeString("en-US", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(t);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Space Mono', monospace",
        textAlign: "right",
        lineHeight: 1.4,
      }}
    >
      <div
        style={{
          fontSize: "0.6rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: MID,
        }}
      >
        Abuja, Nigeria
      </div>
      <div
        style={{
          fontSize: "1rem",
          letterSpacing: "0.08em",
          color: "#888",
          marginTop: "0.25rem",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {time}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const footerRef = useRef(null);
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const bottomRef = useRef(null);
  const spotifyRef = useRef(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  useGSAP(() => {
    const split = SplitText.create(headingRef.current, { type: "chars" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 65%",
        end: "top top",
        once: true,
      },
    });

    tl.from(split.chars, {
      yPercent: 100,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
    }).from(
      spotifyRef.current,
      {
        rotate: 0,
        opacity: 0,
        scale: 1.1,
        duration: 1.3,
        ease: "power3.out",
      },
      "+=2",
    );

    gsap.from(bottomRef.current?.children, {
      opacity: 0,
      y: 16,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 55%",
        once: true,
      },
    });
  }, []);

  return (
    <div ref={footerRef} style={{ height: "100vh" }}>
      <section
        ref={containerRef}
        id="contact"
        style={{
          height: "100%",
          padding: "3rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: BLACK,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            height: "0.5px",
            backgroundColor: "#1a1a1a",
            pointerEvents: "none",
          }}
        ></div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: MID,
            }}
            className="pix"
          >
            05 / Get In Touch
          </div>
          <LiveClock />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: isMobile ? "space-around" : "space-between",
            flexDirection: isMobile ? "column" : "row",
            flex: 1,
            alignItems: isMobile ? "" : "center",
            padding: isMobile ? "2rem 0" : "2rem 5rem 2rem 0",
          }}
        >
          <div
            ref={headingRef}
            className="font-heading"
            style={{
              fontSize: "clamp(3.5rem, 7vw, 8rem)",
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
              color: WHITE,
            }}
          >
            <div style={{ overflow: "hidden" }}>Let's</div>
            <h1
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(255,255,255,0.35)",
                fontStyle: "italic",
                overflow: "hidden",
              }}
            >
              make
            </h1>
            <div style={{ overflow: "hidden " }} className="line-clamp-1">
              something.
            </div>
          </div>

          <iframe
            ref={spotifyRef}
            style={{
              borderRadius: "12px",
              aspectRatio: "auto",
              rotate: "6deg",
            }}
            src="https://open.spotify.com/embed/album/07iqzVICrgPFOpXem6MEpU?utm_source=generator"
            height={isMobile ? "250" : "352"}
            frameBorder="0"
            allowFullScreen=""
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>

        <div
          ref={bottomRef}
          style={{
            display: "flex",
            gap: "1rem",
            alignItems: "flex-end",
            borderTop: "0.5px solid #1f1f1f",
            paddingTop: "1.5rem",
          }}
        >
          <a
            href="mailto:favourfasi46@gmail.com"
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(1rem, 2vw, 1.6rem)",
              color: "#aaa",
              textDecoration: "none",
              borderBottom: "0.5px solid #444",
              paddingBottom: "0.25rem",
              transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) =>
              gsap.to(e.currentTarget, {
                color: WHITE,
                borderColor: WHITE,
                duration: 0.2,
              })
            }
            onMouseLeave={(e) =>
              gsap.to(e.currentTarget, {
                color: "#aaa",
                borderColor: "#444",
                duration: 0.2,
              })
            }
          >
            favourfasi46@gmail.com
          </a>
          <a
            href="https://wa.me/23409073165770"
            style={{
              fontStyle: "italic",
              fontSize: "clamp(1rem, 2vw, 1.6rem)",
              color: MIDLIGHT,
              textDecoration: "none",
              borderBottom: "0.5px solid #444",
              paddingBottom: "0.25rem",
              transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) =>
              gsap.to(e.currentTarget, {
                color: WHITE,
                borderColor: WHITE,
                duration: 0.2,
              })
            }
            onMouseLeave={(e) =>
              gsap.to(e.currentTarget, {
                color: MIDLIGHT,
                borderColor: MID,
                duration: 0.2,
              })
            }
          >
            09073165770
          </a>
        </div>

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.35; }
          }
        `}</style>
      </section>
    </div>
  );
}
