import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { BLACK } from "../constants";

gsap.registerPlugin(ScrambleTextPlugin);

const ICON_CHARS = "⌘⚡◈✦⬡⟨⟩≋⌁☰⎔◆▸◉⊕⌂✺⊞⏣⧖⌬∿⟁⬠⌖";

const phrases = [
  "Code. Design. Repeat.",
  "J. Cole. Messi. Curry.",
  "Ship now. Debug later.",
  "Frontend by day. Stack Overflow by night.",
  "Ctrl + Z is my superpower.",
  "Building things that probably scale.",
  "Coffee. Commits. Chaos.",
  "CSS and I have trust issues.",
  "One more feature won't hurt.",
  "Dream big. Push to main.",
  "Turning bugs into features since... recently.",
  "99 problems but the API is definitely one.",
  "Design like an artist. Ship like an engineer.",
  "TypeScript knows I'm wrong before I do.",
  "Late nights. Bright screens.",
  "Good vibes. Better UI.",
  "J. Cole. Messi. Curry. Me next.",
  "Creating pixels with commitment issues.",
  "Built with caffeine and questionable decisions.",
  "Making the internet slightly less ugly.",
];

const Filler = () => {
  const textRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      repeat: -1,
    });

    phrases.forEach((_, i) => {
      tl.to(textRef.current, {
        duration: 1.5,
        scrambleText: {
          text: phrases[i],
          chars: ICON_CHARS,
          speed: 0.4,
        },
        ease: "power2.out",
      }).to({}, { duration: 9 });
    });

    return () => tl.kill();
  }, []);

  return (
    <div
      style={{
        height: "50dvh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "clamp(5rem, 10vh, 10rem)",
        fontFamily: "'Bebas Neue', sans-serif",
        borderTop: `1px solid ${BLACK}`,
        borderBottom: `1px solid ${BLACK}`,
        textAlign: "center",
        padding: "0 2rem",
      }}
    >
      <span ref={textRef}>{phrases[0]}</span>
    </div>
  );
};

export default Filler;
