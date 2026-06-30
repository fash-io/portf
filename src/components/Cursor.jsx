import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let x = mouseX;
    let y = mouseY;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", move);

    document.addEventListener("mouseleave", () => {
      cursorRef.current.style.opacity = 0;
    });

    document.addEventListener("mouseenter", () => {
      cursorRef.current.style.opacity = 100;
    });

    gsap.ticker.add(() => {
      x += (mouseX - x) * 0.22;
      y += (mouseY - y) * 0.22;

      gsap.set(cursor, {
        x,
        y,
      });
    });

    // hover states
    const targets = document.querySelectorAll("a, button");

    const enter = () => {
      gsap.to(cursor, {
        scale: 1.5,
        duration: 0.2,
        rotate: 15,
        ease: "power3.out",
      });
    };

    const leave = () => {
      gsap.to(cursor, {
        scale: 1,
        duration: 0.2,
        rotate: 0,
        ease: "power3.out",
      });
    };

    targets.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", move);

      targets.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <>
      <style>
        {`
          * {
            cursor: none;
          }
        `}
      </style>

      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 99999,
          pointerEvents: "none",
          transform: "translate(-2px, -2px)",
          willChange: "transform",
          opacity: 0,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M5 4L22 12L14 15L11 23L5 4Z"
            fill="white"
            stroke="black"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
