import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

gsap.registerPlugin(MorphSVGPlugin);

const greetings = [
  "Radhe Radhe", "Hello", "नमस्ते", "Hola", "Bonjour",
  "Ciao", "Olá", "Здравствуйте",
  "Merhaba", "Γειά", "Hej", "Hallo", "Salam",
];

export default function IntroAnimation({ onFinish }) {
  const [index, setIndex] = useState(0);
  const overlayRef = useRef(null);
  const greetingRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    let greetingTimer;

    gsap.fromTo(
      greetingRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.12 }
    );

    if (index < greetings.length - 1) {
      greetingTimer = setTimeout(() => setIndex((i) => i + 1), 180);
    } else {
      greetingTimer = setTimeout(() => {
        const tl = gsap.timeline({
          onComplete: () => onFinish && onFinish(),
        });
        timelineRef.current = tl;

        tl.to([overlayRef.current, greetingRef.current], {
          duration: 1.8,
          y: "-100vh",
          ease: "power4.inOut",
        }).to(
          overlayRef.current.querySelector("path"),
          {
            duration: 1.8,
            morphSVG: "M0,0 L0,300 Q720,900 1440,300 L1440,0 Z",
            ease: "power4.inOut",
          },
          "<"
        );
      }, 300);
    }

    return () => clearTimeout(greetingTimer);
  }, [index, onFinish]);

  // Stop any running timeline if the intro is removed early (e.g. "Skip").
  useEffect(() => () => timelineRef.current?.kill(), []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center text-white overflow-hidden pointer-events-none"
    >
      <p
        ref={greetingRef}
        className="text-5xl md:text-7xl lg:text-8xl font-bold absolute z-20"
        aria-live="off"
      >
        {greetings[index]}
      </p>

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path fill="black" d="M0,0 L0,900 L1440,900 L1440,0 Z" />
      </svg>

      <button
        type="button"
        onClick={() => onFinish && onFinish()}
        className="pointer-events-auto absolute bottom-8 left-1/2 z-30 -translate-x-1/2 rounded-full border border-white/30 px-5 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
      >
        Skip intro
      </button>
    </div>
  );
}
