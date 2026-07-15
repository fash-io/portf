import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, WHITE } from "../constants";
import { useMobile } from "./MobileContext";

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const wrapperRef = useRef(null);
  const tlRef = useRef(null);
  const readyRef = useRef(false); 
  const ua = navigator.userAgent;

  const isSafari =
    /Safari/.test(ua) &&
    !/Chrome/.test(ua) &&
    !/CriOS/.test(ua) &&
    !/FxiOS/.test(ua) &&
    !/EdgiOS/.test(ua);

  const isMobile = useMobile();

  const cols = isMobile ? 2 : 4;
  const numSize = isMobile
    ? "clamp(10rem, 25vw, 8rem)"
    : "clamp(8rem, 30vw, 16rem)";
  const numHeight = isMobile ? "12rem" : "15rem";
  const numPad = isMobile ? "0 1rem 5rem 0" : "5rem 2rem";

  const [progress, setProgress] = useState(0);

  // Preload assets exactly once. Previously this effect had no
  // dependency array, so it reran on every render, recreating the
  // Image element and promises each time and causing progress to
  // resolve almost instantly and unpredictably.
  useEffect(() => {
    let cancelled = false;

    const loadImage = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      });

    const assets = [document.fonts.ready, loadImage("hero/main_img_1.webp")];
    let completed = 0;

    assets.forEach((asset) => {
      asset.then(() => {
        if (cancelled) return;
        completed++;
        setProgress(Math.round((completed / assets.length) * 100));
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Once assets are ready, resume the timeline if it's currently
  // sitting paused at the "wait" label. If it hasn't reached that
  // point yet, readyRef just gets checked when it gets there.
  useEffect(() => {
    if (progress >= 100) {
      readyRef.current = true;
      tlRef.current?.play();
    }
  }, [progress]);

  useGSAP(() => {
    const numbers = loaderRef.current;
    const wrapper = wrapperRef.current;

    const tl = gsap.timeline({ paused: true }).delay(0.5);
    tlRef.current = tl;

    const total = 100;

    gsap.delayedCall(0.05, () => {
      const itemHeight = numbers.children[0].getBoundingClientRect().height;

      tl.from(numbers, {
        y: itemHeight,
        ease: "power2.out",
      });
      tl.addLabel("wait");

      tl.to(numbers, {
        y: -(itemHeight * 25),
        duration: 3,
        ease: "expo.inOut",
      });

      // When playback reaches "wait", GSAP pauses automatically.
      // If assets already finished loading by then, immediately
      // resume instead of sitting on a pointless pause.
      tl.addPause("wait", () => {
        if (readyRef.current) {
          tl.play();
        }
      });

      tl.to(numbers, {
        y: -(itemHeight * total),
        duration: 6,
        ease: "expo.inOut",
      });
      tl.to(
        numbers,
        {
          y: -(itemHeight * (total + 1)),
          ease: "power2.out",
        },
        "+=0.25",
      )
        .to(
          numbers,
          {
            y: -(itemHeight * (total + 2)),
            ease: "power2.out",
          },
          "+=1",
        )
        .to(
          wrapper.querySelectorAll(".line"),
          {
            yPercent: -100,
            duration: 0.85,
            ease: "power2.inOut",
            stagger: 0.1,
            onComplete: () => {
              wrapper.style.display = "none";
              onComplete?.();
            },
          },
          "+=0.5",
        );

      // Now that the whole sequence exists, kick it off. It'll run
      // the intro, then genuinely wait at "wait" for real asset load
      // (via the progress effect above) unless already ready.
      tl.play();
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
        height: isSafari && isMobile ? "120dvh" : "100dvh",
        overflow: "hidden",
      }}
    >
      {Array.from({ length: cols - 1 }, (_, i) => (
        <div
          key={i}
          className="line"
          style={{
            backgroundColor: BLACK,
            height: "100%",
            width: "100%",
            zIndex: 0,
          }}
        />
      ))}

      <div
        className="line"
        style={{
          overflow: "hidden",
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-end",
          padding: numPad,
          backgroundColor: BLACK,
          zIndex: 1001,
        }}
      >
        <div
          style={{
            height: numHeight,
            overflow: "hidden",
            position: "absolute",
            bottom: isMobile && isSafari ? "8rem" : "2rem",
            display: "flex",
            zIndex: 1001,
          }}
        >
          <div
            className="pix"
            ref={loaderRef}
            style={{
              fontSize: numSize,
              height: numHeight,
              color: WHITE,
              lineHeight: "10%",
              textAlign: "right",
              willChange: "transform",
              backgroundColor: BLACK,
              zIndex: 1001,
            }}
          >
            {Array.from({ length: 101 }, (_, i) => (
              <div
                key={i}
                style={{
                  height: numHeight,
                  lineHeight: numHeight,
                  zIndex: 1001,
                }}
              >
                {i}%
              </div>
            ))}
            <div
              style={{
                height: numHeight,
                lineHeight: numHeight,
                fontSize: isMobile
                  ? "clamp(7rem, 15vw, 8rem)"
                  : "clamp(8rem, 30vw, 16rem)",
                zIndex: 1001,
              }}
            >
              READY
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
