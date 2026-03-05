"use client";

import { useState } from "react";
import { CyberButton, CyberPanel, Badge } from "./CyberUI";
import InputScreen from "./InputScreen";
import PersonaCard from "./PersonaCard";
import type { PersonaRecord } from "@/types/schema";
import Link from "next/link";

interface DashboardProps {
  initialPersonas: PersonaRecord[];
  plan: string;
  creditsUsed: number;
  creditsLimit: number;
}

export default function Dashboard({
  initialPersonas,
  plan,
  creditsUsed,
  creditsLimit,
}: DashboardProps) {
  const [personas, setPersonas] = useState<PersonaRecord[]>(initialPersonas);
  const [showInput, setShowInput] = useState(false);

  const used = creditsUsed ?? 0;
  const limit = creditsLimit ?? 0;
  const ratio = limit ? Math.min(used / limit, 1) : 0;

  function handleNewPersona(p: PersonaRecord) {
    setPersonas((prev) => [p, ...prev]);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full border border-cyan flex items-center justify-center text-xl">
            🧬
          </div>
          <div>
            <p className="font-heading text-xs tracking-[0.2em] uppercase text-cyan">
              DNAI HUMANS LAB
            </p>
            <p className="text-xs text-slate-400">
              Synthesis panel for your AI influencer DNA.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="text-right">
            <p className="text-slate-400 mb-1">
              Plan:{" "}
              <span className="text-cyan font-medium uppercase">
                {plan}
              </span>
            </p>
            <div className="w-40 h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan via-pink to-purple"
                style={{ width: `${ratio * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Syntheses used: {used} / {limit || "∞"}
            </p>
          </div>
          <CyberButton onClick={() => setShowInput(true)}>
            ⚡ NEW SYNTHESIS
          </CyberButton>
        </div>
      </div>

      {personas.length === 0 ? (
        <CyberPanel className="p-10 mt-4 text-center space-y-4">
          <p className="text-3xl">⚡</p>
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-cyan">
            NO HUMANS IN YOUR LAB YET
          </p>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Spin up your first AI influencer persona in under a minute. You
            will get DNA Lock, captions, calendar, and seed image prompts out of
            the box.
          </p>
          <CyberButton onClick={() => setShowInput(true)}>
            SYNTHESIZE YOUR FIRST HUMAN
          </CyberButton>
        </CyberPanel>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <p>
              {personas.length} humans synthesized •{" "}
              <Link href="/gallery" className="text-cyan hover:text-pink">
                View public gallery
              </Link>
            </p>
            <Badge color="green">SYNTHESIS LAB ONLINE</Badge>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {personas.map((p) => (
              <PersonaCard key={p.id} persona={p} />
            ))}
          </div>
        </div>
      )}

      <InputScreen
        open={showInput}
        onClose={() => setShowInput(false)}
        onPersonaCreated={handleNewPersona}
        plan={plan}
        creditsUsed={used}
        creditsLimit={limit}
      />
    </div>
  );
}

