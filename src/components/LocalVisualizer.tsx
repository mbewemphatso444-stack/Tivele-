/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";

interface LocalVisualizerProps {
  isPlaying: boolean;
  genre: string;
}

export default function LocalVisualizer({ isPlaying, genre }: LocalVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const phaseRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 250;
      canvas.height = canvas.parentElement?.clientHeight || 60;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Get color accents based on the playing genre
    let colorHex = "#fbbf24"; // default amber
    if (genre === "afro-pop") colorHex = "#ef4444"; // red-500
    else if (genre === "local-folk") colorHex = "#10b981"; // emerald-500
    else if (genre === "gospel") colorHex = "#3b82f6"; // blue-500
    else if (genre === "hip-hop") colorHex = "#a855f7"; // purple-500
    else if (genre === "dancehall") colorHex = "#eab308"; // yellow-500

    const barCount = 20;
    const barWidth = 4;
    const gap = 3;
    // Keep individual heights for dampening
    const barHeights = Array(barCount).fill(5);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;

      // Draw background ambient glow
      ctx.save();
      const glowGrad = ctx.createLinearGradient(0, height, 0, 0);
      glowGrad.addColorStop(0, "rgba(15, 15, 18, 0.0)");
      glowGrad.addColorStop(1, `${colorHex}15`); // very faint
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // Draw mathematical waveforms
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = `${colorHex}40`; // 25% opacity
      ctx.lineWidth = 1.5;

      const phaseShift = isPlaying ? 0.08 : 0.005;
      phaseRef.current += phaseShift;

      // Draw a nice dual sine wave at the background
      for (let x = 0; x < width; x++) {
        const amplitude = isPlaying ? 10 + Math.sin(phaseRef.current * 0.5) * 4 : 2;
        const frequency = 0.02;
        const y = height / 2 + Math.sin(x * frequency + phaseRef.current) * amplitude;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw a second phase-shifted sine wave
      ctx.beginPath();
      ctx.strokeStyle = `${colorHex}25`;
      for (let x = 0; x < width; x++) {
        const amplitude = isPlaying ? 8 + Math.cos(phaseRef.current * 0.7) * 3 : 1;
        const frequency = 0.015;
        const y = height / 2.2 + Math.sin(x * frequency - phaseRef.current * 1.2) * amplitude;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Draw floating bars
      const totalBarWidth = barCount * (barWidth + gap) - gap;
      const startX = (width - totalBarWidth) / 2;

      for (let i = 0; i < barCount; i++) {
        let targetHeight = 4;
        if (isPlaying) {
          // Generate realistic equalizer heights
          const frequencyMultiplier = Math.sin((phaseRef.current + i * 0.3)) * 0.5 + 0.5;
          const randomJitter = Math.random() * 8;
          targetHeight = 4 + (frequencyMultiplier * (height - 18)) + randomJitter;
          
          // Custom EQ curves for genres
          if (genre === "hip-hop" && (i < 5 || i > 15)) {
            // heavy bass (ends) for hiphop
            targetHeight *= 1.3;
          } else if (genre === "gospel" && i > 7 && i < 13) {
            // vocal/mid-heavy range
            targetHeight *= 1.2;
          }
        }

        // Dampen the heights for smoothing
        barHeights[i] += (targetHeight - barHeights[i]) * 0.25;
        // Keep inside bounds
        barHeights[i] = Math.max(3, Math.min(height - 10, barHeights[i]));

        const x = startX + i * (barWidth + gap);
        const y = height - barHeights[i] - 5;

        // Draw rounded rectangle for each bar
        ctx.save();
        const radGrad = ctx.createLinearGradient(x, height, x, y);
        radGrad.addColorStop(0, `${colorHex}ee`);
        radGrad.addColorStop(1, `${colorHex}66`);
        
        ctx.fillStyle = radGrad;
        ctx.shadowColor = colorHex;
        ctx.shadowBlur = isPlaying ? 4 : 0;

        ctx.beginPath();
        // Native canvas roundRect support or standard rect for stability
        if (ctx.roundRect) {
          ctx.roundRect(x, y, barWidth, barHeights[i], 2);
        } else {
          ctx.rect(x, y, barWidth, barHeights[i]);
        }
        ctx.fill();
        ctx.restore();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [isPlaying, genre]);

  return (
    <div className="relative w-full h-[55px] bg-[#141419]/60 rounded-lg overflow-hidden border border-white/5 flex items-end py-1">
      <canvas ref={canvasRef} className="w-full h-full block" id="canvas-eq-visualizer" />
      <span className="absolute bottom-1 right-2 font-mono text-[8px] text-white/30 uppercase tracking-widest pointer-events-none">
        {isPlaying ? "Live Signal" : "Engine Ready"}
      </span>
    </div>
  );
}
