"use client";

import { cn } from "@/lib/utils";
import React from "react";

export const AnimatedGrid = () => {
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const numSquares = 150;

  if (!isMounted) {
    return null;
  }
  
  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden bg-background">
      <div
        className={cn(
          "absolute inset-0 z-0 h-full w-full",
          "[background-image:radial-gradient(ellipse_80%_80%_at_50%_-20%,hsl(var(--primary)/0.2),rgba(255,255,255,0))]"
        )}
      ></div>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />
      <div className="absolute inset-0 z-10 h-full w-full">
        {Array.from(Array(numSquares)).map((_, i) => {
          const duration = Math.random() * 5 + 2;
          const delay = Math.random() * 5;
          const size = Math.floor(Math.random() * 50 + 10);
          const x = Math.random() * 100;
          const y = Math.random() * 100;
          const opacity = Math.random() * 0.1 + 0.02;

          return (
            <div
              key={i}
              style={
                {
                  width: `${size}px`,
                  height: `${size}px`,
                  left: `${x}%`,
                  top: `${y}%`,
                  opacity: opacity,
                  animation: `move ${duration}s linear ${delay}s infinite`,
                } as React.CSSProperties
              }
              className="absolute rounded-lg border border-primary/20 bg-primary/5"
            />
          );
        })}
      </div>
      <style jsx>{`
        @keyframes move {
          0% {
            transform: translate(0, 0) rotate(0deg);
          }
          100% {
            transform: translate(calc(200px * (0.5 - ${Math.random()})), calc(200px * (0.5 - ${Math.random()}))) rotate(calc(90deg * (0.5 - ${Math.random()})));
          }
        }
      `}</style>
    </div>
  );
};
