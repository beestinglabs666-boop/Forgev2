"use client";

import Vial from "./Vial";

const phases = [
  "SCANNING DNA SEQUENCE…",
  "MAPPING NEURAL PATHWAYS…",
  "SYNTHESIZING PERSONALITY…",
  "GENERATING VISUAL IDENTITY…",
  "CALIBRATING CONTENT ENGINE…",
  "RENDERING PHOTO SEEDS…",
  "DEPLOYING HUMAN…",
];

interface LoadingScreenProps {
  visible: boolean;
}

export default function LoadingScreen({ visible }: LoadingScreenProps) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/90">
      <div className="absolute inset-0 matrix-bg opacity-60" />
      <div className="absolute inset-0 scanlines pointer-events-none" />
      <div className="relative z-10 max-w-xl w-full mx-4 p-8 panel border border-cyan/70">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full border border-cyan flex items-center justify-center text-3xl animate-[float_3s_ease-in-out_infinite]">
              🧬
            </div>
            <div>
              <p className="font-heading text-xs tracking-[0.24em] uppercase text-cyan">
                SYNTHESIZING HUMAN
              </p>
              <p className="text-xs text-slate-400">
                Splicing archetypes, training voice, and priming photo DNA.
              </p>
            </div>
          </div>
          <div className="text-right text-[10px] text-slate-500">
            <p>Claude Sonnet // Flux Pro</p>
            <p>ETA: &lt; 60s</p>
          </div>
        </div>

        <div className="flex items-end justify-center mb-5">
          <Vial color="cyan" delay={0} />
          <Vial color="pink" delay={200} />
          <Vial color="purple" delay={400} />
          <Vial color="green" delay={600} />
        </div>

        <div className="mb-3 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyan via-pink to-purple animate-[pulse_1.8s_ease-in-out_infinite]" />
        </div>

        <p className="text-xs text-cyan mt-2">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-cyan animate-pulse" />
          <RotatingPhase />
        </p>
      </div>
    </div>
  );
}

function RotatingPhase() {
  const index =
    Math.floor(Date.now() / 2200) % phases.length;
  return <span>{phases[index]}</span>;
}

