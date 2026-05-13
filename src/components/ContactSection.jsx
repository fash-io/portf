import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, MID, socialLinks, WHITE } from "../constants";
import { SplitText } from "gsap/all";
import { LiveClock } from "./LiveClock";

export default function ContactSection() {
  const footerRef = useRef(null);
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const bottomRef = useRef(null);
  const dockRef = useRef(null);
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
    })
      .from(dockRef.current.querySelectorAll("li"), {
        yPercent: -1000,
        opacity: 0,
        ease: "power3.out",
        stagger: 0.2,
      })
      .from(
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

    let dock = dockRef.current;
    let icons = dock.querySelectorAll("li");
    let firstIcon = icons[0];

    let min = 48;
    let max = 120;
    let bound = min * Math.PI;

    gsap.set(icons, {
      transformOrigin: "50% 120%",
      height: 40,
    });

    gsap.set(dock, {
      position: "relative",
      height: 60,
    });

    dock.addEventListener("mousemove", (event) => {
      let offset = dock.getBoundingClientRect().left + firstIcon.offsetLeft;
      updateIcons(event.clientX - offset);
    });

    dock.addEventListener("mouseleave", () => {
      gsap.to(icons, {
        duration: 0.3,
        scale: 1,
        x: 0,
      });
    });

    function updateIcons(pointer) {
      for (let i = 0; i < icons.length; i++) {
        let icon = icons[i];
        let distance = i * min + min / 2 - pointer;
        // eslint-disable-next-line no-useless-assignment
        let x = 0;
        let scale = 1;

        if (-bound < distance && distance < bound) {
          let rad = (distance / min) * 0.5;
          scale = 1 + (max / min - 1) * Math.cos(rad);
          x = 2 * (max - min) * Math.sin(rad);
        } else {
          x = (-bound < distance ? 2 : -2) * (max - min);
        }

        gsap.to(icon, {
          duration: 0.3,
          x: x,
          scale: scale,
        });
      }
    }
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
            justifyContent: "space-between",
            borderTop: "0.5px solid #1f1f1f",
            paddingTop: "1.5rem",
            flexDirection: isMobile ? "column" : "row",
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

          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <ul
              ref={dockRef}
              style={{
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "flex-end",
                height: 40,
                listStyle: "none",
              }}
            >
              {socialLinks.map(({ image, link }) => (
                <li
                  key={link}
                  style={{ width: 40, height: 40, margin: "0 4px" }}
                >
                  <a style={{ display: "block", height: "100%" }} href={link}>
                    <img
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                      src={image}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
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
