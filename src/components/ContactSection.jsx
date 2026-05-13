import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, MID, WHITE } from "../constants";
import Clock from "./Clock";

export default function ContactSection() {
  const footerRef = useRef(null);
  const containerRef = useRef(null);
  const emailRef = useRef(null);

  useGSAP(() => {
    gsap.from(containerRef.current?.querySelectorAll("[data-contact-item]"), {
      opacity: 1,
      y: 30,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
        once: true,
      },
    });

    gsap.from(containerRef.current, {
      yPercent: -100,
      ease: "power2.out",
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top bottom",
        end: "center center",
        scrub: true,
      },
    });
  }, []);

  return (
    <div ref={footerRef} style={{ height: "100vh", backgroundColor: "red" }}>
      <section
        ref={containerRef}
        id="contact"
        style={{
          padding: "6rem 3rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          overflow: "hidden",
          backgroundColor: BLACK,
          height: "100%",
        }}
      >
        <div
          data-contact-item
          className="pix"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: MID,
            marginBottom: "2rem",
            zIndex: 1,
          }}
        >
          05 / Get In Touch
        </div>

        <div
          data-contact-item
          className="font-heading"
          style={{
            fontSize: "clamp(3rem, 8vw, 9rem)",
            lineHeight: 0.9,
            textTransform: "uppercase",
            marginBottom: "3rem",
            color: WHITE,
            zIndex: 1,
          }}
        >
          LET&apos;S TALK
        </div>

        <a
          ref={emailRef}
          href="mailto:favourfasi46@gmail.com"
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontStyle: "italic",
            fontSize: "clamp(1.2rem, 2.5vw, 2.5rem)",
            color: "#ccc",
            textDecoration: "none",
            borderBottom: `1px solid #444`,
            paddingBottom: "0.5rem",
            display: "inline-block",
            transition: "color 0.2s, border-color 0.2s",
            position: "relative",
            zIndex: 2,
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            gsap.to(e.target, {
              color: WHITE,
              borderColor: WHITE,
              duration: 0.2,
            });
          }}
          onMouseLeave={(e) => {
            gsap.to(e.target, {
              color: "#ccc",
              borderColor: "#444",
              duration: 0.2,
            });
          }}
          data-contact-item
        >
          favourfasi46@gmail.com
        </a>

        <div
          style={{
            position: "absolute",
            top: "-50%",
            right: "-10%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.05)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-30%",
            left: "-5%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.03)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
        <div className="mt-5">
          <Clock />
        </div>
      </section>
    </div>
  );
}
