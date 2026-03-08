import { useEffect, useRef } from "react";

export default function BugFollower() {
  const bugRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    let bug = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: 0,
      vy: 0
    };

    const speed = 0.05;     // acceleration toward cursor
    const friction = 0.92;  // slows bug down

    const moveMouse = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", moveMouse);

    const animate = () => {
      const dx = mouse.x - bug.x;
      const dy = mouse.y - bug.y;

      // acceleration toward cursor
      bug.vx += dx * speed;
      bug.vy += dy * speed;

      // friction
      bug.vx *= friction;
      bug.vy *= friction;

      // move bug
      bug.x += bug.vx;
      bug.y += bug.vy;

      // rotation
      const angle = Math.atan2(bug.vy, bug.vx) * (180 / Math.PI);

      if (bugRef.current) {
        bugRef.current.style.transform = `
          translate(${bug.x}px, ${bug.y}px)
          rotate(${angle}deg)
        `;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", moveMouse);
    };
  }, []);

  return (
    <div
      ref={bugRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        fontSize: "32px",
        pointerEvents: "none",
        zIndex: 9999
      }}
    >
      🐞
    </div>
  );
}