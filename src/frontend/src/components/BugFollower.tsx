import { useEffect, useRef, useState } from "react";

export default function BugCursor() {
  const bugRef = useRef<HTMLDivElement | null>(null);
  const prevMouse = useRef({ x: 0, y: 0 });

  const [count, setCount] = useState(0);
  const [squish, setSquish] = useState(false);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const moveBug = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      // calculate movement direction
      const dx = x - prevMouse.current.x;
      const dy = y - prevMouse.current.y;

      if (dx !== 0 || dy !== 0) {
        const newAngle = Math.atan2(dy, dx) * (180 / Math.PI);
        setAngle(newAngle);
      }

      prevMouse.current = { x, y };

      if (bugRef.current) {
        bugRef.current.style.left = x + "px";
        bugRef.current.style.top = y + "px";
      }
    };

    const clickBug = (e: MouseEvent) => {
      if (!bugRef.current) return;

      const rect = bugRef.current.getBoundingClientRect();

      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        setCount((c) => c + 1);

        setSquish(true);
        setTimeout(() => setSquish(false), 150);
      }
    };

    window.addEventListener("mousemove", moveBug);
    window.addEventListener("click", clickBug);

    return () => {
      window.removeEventListener("mousemove", moveBug);
      window.removeEventListener("click", clickBug);
    };
  }, []);

  return (
    <>
      <div
        ref={bugRef}
        className="bug-follower"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          fontSize: "32px",
          pointerEvents: "none",
          transform: `translate(-50%, -50%) rotate(${angle + 90}deg) ${
            squish ? "scale(0.7)" : "scale(1)"
          }`,
          transition: "transform 0.1s"
        }}
      >
       
        🐞
      </div>

      <div className="bug-counter">
        Bugs Found: {count}
      </div>
    </>

  );
}