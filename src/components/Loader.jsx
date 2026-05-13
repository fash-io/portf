import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, WHITE } from "../constants";

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const wrapperRef = useRef(null);

  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  const cols = isMobile ? 2 : 4;
  const numSize = isMobile
    ? "clamp(10rem, 25vw, 8rem)"
    : "clamp(8rem, 30vw, 16rem)";
  const numHeight = isMobile ? "12rem" : "15rem";
  const numPad = isMobile ? "1rem 1rem 1rem 0" : "2rem";

  useGSAP(() => {
    const numbers = loaderRef.current;
    const wrapper = wrapperRef.current;

    const total = 100;

    gsap.delayedCall(0.05, () => {
      const itemHeight = numbers.children[0].getBoundingClientRect().height;

      const tl = gsap.timeline();

      tl.to(numbers, {
        y: -(itemHeight * total),
        duration: 6,
        ease: "expo.inOut",
      })
        .to({}, { duration: 0.25 })
        .to(wrapper.querySelectorAll(".line"), {
          yPercent: -100,
          duration: 0.85,
          ease: "power2.inOut",
          stagger: 0.1,
          onComplete: () => {
            wrapper.style.display = "none";
            onComplete?.();
          },
        });
    });
  });

  return (
    <div
      ref={wrapperRef}
      style={{
        zIndex: 100,
        position: "fixed",
        inset: 0,
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {Array.from({ length: cols - 1 }, (_, i) => (
        <div
          key={i}
          className="line"
          style={{ backgroundColor: BLACK, height: "100%", width: "100%" }}
        />
      ))}

      <div
        className="line"
        style={{
          overflowY: "hidden",
          backgroundColor: BLACK,
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-end",
          padding: numPad,
        }}
      >
        <div style={{ height: numHeight, overflowY: "hidden" }}>
          <div
            className="pix"
            ref={loaderRef}
            style={{
              fontSize: numSize,
              color: WHITE,
              lineHeight: 1,
              textAlign: "right",
              willChange: "transform",
              height: numHeight,
              backgroundColor: BLACK,
            }}
          >
            {Array.from({ length: 101 }, (_, i) => (
              <div key={i} style={{ height: numHeight, lineHeight: numHeight }}>
                {i}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
