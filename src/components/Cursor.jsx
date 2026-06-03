import { useEffect, useState } from "react";

export default function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ring, setRing] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let rx = 0, ry = 0;
    let mx = 0, my = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      setPos({ x: mx, y: my });
    };

    const animate = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      setRing({ x: rx, y: ry });
      requestAnimationFrame(animate);
    };
    animate();

    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);

    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, button, input, textarea").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      document.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div
        className={`cursor ${hovered ? "hovered" : ""}`}
        style={{ left: pos.x, top: pos.y }}
      />
      <div
        className={`cursor-ring ${hovered ? "hovered" : ""}`}
        style={{ left: ring.x, top: ring.y }}
      />
    </>
  );
}
