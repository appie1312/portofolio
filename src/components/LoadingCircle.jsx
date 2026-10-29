import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function LoadingCircle({ label = "Laden...", className = "" }) {
  const loaderRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const context = gsap.context(() => {
      gsap.to(".loading-circle__arc", {
        rotate: 360,
        duration: 0.9,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
    }, loaderRef);

    return () => context.revert();
  }, []);

  return (
    <div
      ref={loaderRef}
      className={`loading-circle ${className}`.trim()}
      role="status"
      aria-label={label}
    >
      <svg className="loading-circle__arc" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="18" />
      </svg>
    </div>
  );
}

export default LoadingCircle;
