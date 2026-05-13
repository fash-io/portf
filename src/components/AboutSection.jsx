import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, MID } from "../constants";

export default function AboutSection() {
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  useGSAP(() => {
    gsap.from(contentRef.current?.querySelectorAll("p"), {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.2,
      scrollTrigger: {
        trigger: contentRef.current,
        start: isMobile ? "top 70%" : "top 40%",
        once: true,
      },
    });
    gsap.from(titleRef.current?.querySelectorAll(".letter"), {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 70%",
        once: true,
      },
    });
  }, []);

  return (
    <section
      id="about"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        borderBottom: `1px solid ${BLACK}`,
      }}
    >
      <div
        style={{
          padding: "6rem 3rem",
          borderRight: `1px solid ${BLACK}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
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
          02 / About.tsx
        </div>
        <div
          ref={titleRef}
          style={{
            position: "relative",
            fontSize: "clamp(4rem, 8vw, 9rem)",
            lineHeight: 0.9,
            textTransform: "uppercase",
          }}
          className="font-heading"
        >
          <div className="letter">WHO</div>
          <div className="mx-auto flex flex-col items-center letter">
            <div className="border-black border-2 size-10 lg:size-15 rounded-full mb-2"></div>
            <div className="border-black border-2 size-20 lg:size-30 h-30 lg:h-40 rounded-2xl"></div>
          </div>
          <span className="absolute opacity-0">I</span>
          <div className="text-right letter">AM.</div>
        </div>
      </div>
      <div
        ref={contentRef}
        style={{
          padding: "6rem 3rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        <p
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.1rem, 1.8vw, 1.6rem)",
            lineHeight: 1.6,
            marginBottom: "3rem",
            color: "#2a2a2a",
          }}
        >
          I'm a Computer Science graduate with a sharp eye for clean systems and
          functional design. Trained rigorously — both academically and
          professionally — I bring a{" "}
          <em style={{ color: MID }}>methodical, results-first</em> approach to
          every project I touch.
        </p>
        <p
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.1rem, 1.8vw, 1.6rem)",
            lineHeight: 1.6,
            color: "#2a2a2a",
          }}
        >
          Whether it's architecting a backend system or thinking through a
          user-facing product, I care about work that is{" "}
          <em style={{ color: MID }}>
            precise, purposeful, and built to last.
          </em>
        </p>
      </div>
    </section>
  );
}
