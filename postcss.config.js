"use client";

interface VialProps {
  color: "cyan" | "pink" | "purple" | "green";
  delay?: number;
}

export default function Vial({ color, delay = 0 }: VialProps) {
  const colorMap: Record<VialProps["color"], string> = {
    cyan: "#00ffe7",
    pink: "#ff00c8",
    purple: "#a855f7",
    green: "#22c55e",
  };

  const liquidColor = colorMap[color];

  return (
    <div className="relative h-32 w-10 mx-2 flex flex-col items-center justify-end">
      <div className="absolute inset-x-1 bottom-0 top-3 rounded-b-full rounded-t-md border border-cyan/40 bg-black/60 shadow-[0_0_18px_rgba(0,255,231,0.45)] overflow-hidden">
        <div
          className="absolute inset-x-0 bottom-0 animate-[vialFill_3s_ease-out_infinite]"
          style={{
            background: `linear-gradient(to top, ${liquidColor}, ${liquidColor}55)`,
            animationDelay: `${delay}ms`,
          }}
        />
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white/70"
            style={{
              left: `${10 + i * 12}%`,
              width: 4,
              height: 4,
              bottom: "5%",
              animation:
                "bubbleRise 2.6s ease-out infinite",
              animationDelay: `${delay + i * 220}ms`,
              backgroundColor: liquidColor,
              boxShadow: `0 0 8px ${liquidColor}`,
            }}
          />
        ))}
      </div>
      <div className="absolute -top-2 h-3 w-5 rounded-sm bg-slate-900 border border-cyan/50" />
    </div>
  );
}

