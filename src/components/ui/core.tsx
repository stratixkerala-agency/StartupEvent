"use client";

import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

let audioCtx: AudioContext | null = null;
let keepAlive = false;

type AudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

const ensureAudioContext = () => {
  if (typeof window === "undefined") return null;
  
  if (!audioCtx) {
    const AudioContextCtor = window.AudioContext || (window as AudioWindow).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  
  if (!keepAlive) {
    keepAlive = true;
    const events = ["click", "mousemove", "keydown", "touchstart", "scroll"];
    const resumeHandler = () => {
      if (audioCtx?.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
    };
    events.forEach(e => document.addEventListener(e, resumeHandler, { passive: true }));
  }
  
  return audioCtx;
};

const playClickSound = () => {
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.frequency.value = 800;
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.05);
  } catch {}
};

const createScratchSound = (speed: number) => {
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const bufferSize = ctx.sampleRate * 0.05;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 2000 + speed * 50;
    filter.Q.value = 2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  } catch {}
};

const MouseSound = () => {
  React.useEffect(() => {
    ensureAudioContext();
    let lastX = 0, lastY = 0, lastTime = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const timeDiff = now - lastTime;
      if (timeDiff > 80 && dist > 3) {
        createScratchSound(dist / timeDiff * 10);
        lastX = e.clientX;
        lastY = e.clientY;
        lastTime = now;
      }
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);
  return null;
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", onClick, ...props }, ref) => {
    const variants = {
      primary: "bg-foreground text-background hover:bg-background hover:text-foreground border-transparent hover:border-foreground",
      secondary: "bg-transparent text-foreground border-2 border-foreground hover:bg-foreground hover:text-background",
      ghost: "bg-transparent text-foreground border-none hover:underline",
    };

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      ensureAudioContext();
      playClickSound();
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        className={cn(
          "px-8 py-4 uppercase tracking-widest font-medium text-sm transition-all duration-100 focus-visible:outline focus-visible:outline-3 focus-visible:outline-foreground focus-visible:outline-offset-3 border",
          variants[variant],
          className
        )}
        onClick={handleClick}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export const Section = ({
  children,
  className,
  id,
  inverted = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  inverted?: boolean;
}) => (
  <section
    id={id}
    className={cn(
      "py-24 md:py-32 lg:py-40 px-6 md:px-8 lg:px-12 relative overflow-hidden",
      inverted ? "bg-foreground text-background" : "bg-background text-foreground",
      className
    )}
  >
    {children}
  </section>
);

export const Rule = ({
  weight = "thin",
  className,
}: {
  weight?: "hairline" | "thin" | "medium" | "thick" | "ultra";
  className?: string;
}) => {
  const weights = {
    hairline: "h-[1px] bg-border-light",
    thin: "h-[1px] bg-foreground",
    medium: "h-[2px] bg-foreground",
    thick: "h-[4px] bg-foreground",
    ultra: "h-[8px] bg-foreground",
  };
  return <div className={cn("w-full", weights[weight], className)} />;
};

export const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("max-w-6xl mx-auto w-full", className)}>{children}</div>
);

export { MouseSound };
