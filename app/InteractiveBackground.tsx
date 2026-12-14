"use client";

import { useEffect, useRef } from "react";

/**
 * Latar belakang halaman yang interaktif:
 * - Bola air (orb) mengikuti kursor dengan lerp halus — pergerakan kursor
 *   jadi kunci animasi, background ikut mengikuti kursor.
 * - Setiap scroll: blob latar belakang bergerak (paralsiasi halus).
 */
export default function InteractiveBackground() {
  const orbRef = useRef<HTMLDivElement>(null);
  const blobsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orb = orbRef.current;
    const blobs = blobsRef.current;
    if (!orb || !blobs) return;

    const cursor = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: cursor.x, y: cursor.y };

    const onMove = (e: MouseEvent) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const tick = () => {
      // Bola air mengikuti kursor (lerp; kecepatan bertambah saat kursor bergerak cepat)
      const dx = cursor.x - pos.x;
      const dy = cursor.y - pos.y;
      const speed = 0.1 + Math.min(Math.hypot(dx, dy) / 400, 0.2);
      pos.x += dx * speed;
      pos.y += dy * speed;
      orb.style.transform = `translate(${pos.x}px, ${pos.y}px)`;

      // Background ikut: scroll menggeser blob, kursor menggeser background
      const scrollY = window.scrollY;
      blobs.style.transform = `translateY(${-scrollY * 0.35}px) translate(${(pos.x - window.innerWidth / 2) * 0.01}px, ${(pos.y - window.innerHeight / 2) * 0.01}px)`;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Blob latar belakang — bergerak setiap scroll dan ikut kursor */}
      <div ref={blobsRef} className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-700/10 rounded-full blur-3xl animate-blob-drift" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-3xl animate-blob-drift-2" />
      </div>

      {/* Bola air yang mengikuti kursor */}
      <div ref={orbRef} className="absolute left-0 top-0 w-0 h-0 pointer-events-none">
        <div className="w-[800px] h-[800px] rounded-full bg-teal-400/8 blur-3xl animate-water-pulse -translate-x-[400px] -translate-y-[400px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}
