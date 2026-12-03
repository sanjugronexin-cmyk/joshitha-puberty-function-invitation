import type { CSSProperties } from "react";

const spriteSize = 168;
const sheetWidth = 1024;
const sheetHeight = 1536;

// Top-left coordinates of individual sprites in the supplied PNG.
const sprites = {
  yellow: [168, 92],
  rose: [780, 50],
  leaf: [505, 227],
  pink: [770, 382],
} as const;

const flowers = [
  { sprite: "yellow", left: 9, size: 19, duration: 25, delay: -7, drift: 26 },
  { sprite: "rose", left: 83, size: 24, duration: 30, delay: -16, drift: -32 },
  { sprite: "leaf", left: 28, size: 16, duration: 34, delay: 3, drift: -24 },
  { sprite: "pink", left: 67, size: 20, duration: 29, delay: 10, drift: 31 },
  { sprite: "rose", left: 42, size: 14, duration: 27, delay: -19, drift: 27 },
  { sprite: "yellow", left: 92, size: 14, duration: 32, delay: 17, drift: -27 },
  { sprite: "pink", left: 16, size: 15, duration: 33, delay: -21, drift: 23 },
  { sprite: "rose", left: 34, size: 20, duration: 29, delay: -11, drift: -29 },
  { sprite: "yellow", left: 55, size: 17, duration: 31, delay: -25, drift: 22 },
  { sprite: "leaf", left: 73, size: 14, duration: 35, delay: -5, drift: -24 },
  { sprite: "pink", left: 87, size: 18, duration: 28, delay: -13, drift: -28 },
  { sprite: "leaf", left: 5, size: 17, duration: 32, delay: 6, drift: 29 },
] as const;

export function FallingFlowers() {
  return (
    <div className="falling-flowers" aria-hidden="true">
      {flowers.map(({ sprite, left, size, duration, delay, drift }) => {
        const [x, y] = sprites[sprite];

        return (
          <span
            key={left}
            className="falling-flower"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              backgroundSize: `${(sheetWidth / spriteSize) * 100}% ${(sheetHeight / spriteSize) * 100}%`,
              backgroundPosition: `${(x / (sheetWidth - spriteSize)) * 100}% ${(y / (sheetHeight - spriteSize)) * 100}%`,
              "--flower-drift": `${drift}px`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}
