"use client";

import { useState } from "react";
import { CyberButton, CyberPanel, Badge } from "./CyberUI";
import LoadingScreen from "./LoadingScreen";
import PricingModal from "./PricingModal";
import type { PersonaRecord } from "@/types/schema";

const ARCHETYPES = [
  "Femme Fatale",
  "Tech God",
  "Street Oracle",
  "Bio Athlete",
  "Dark Artist",
  "Neo Shaman",
  "Wealth Oracle",
  "Culture Prophet",
  "Science Rebel",
] as const;

const NICHES = [
  "Fitness & Biohacking",
  "Fashion & Streetwear",
  "Tech & AI",
  "Lifestyle & Luxury",
  "Art & NFTs",
  "Music & Nightlife",
  "Wellness & Spirituality",
  "Gaming & Esports",
  "Finance & Crypto",
  "Food & Travel",
] as const;

const VIBES = [
  "Dominant",
  "Mysterious",
  "Playful",
  "Intellectual",
  "Seductive",
  "Rebellious",
  "Authentic",
  "Aspirational",
] as const;

const GENDERS = ["Female", "Male", "Non-binary", "Androgynous"] as const;
const AGE_RANGES = ["18-24", "25-30", "31-40", "40+"] as const;
const ETHNICITIES = [
  "Asian",
  "Caucasian",
  "Black-African",
  "Latina-Latino",
  "Middle Eastern",
  "Mixed-Ambiguous",
  "South Asian",
] as const;

const PLATFORMS = [
  "Instagram",
  "TikTok",
  "YouTube",
  "Twitter/X",
  "LinkedIn",
  "OnlyFans (premium)",
] as const;

interface InputScreenProps {
  open: boolean;
  onClose: () => void;
  onPersonaCreated: (persona: PersonaRecord) => void;
  plan: string;
  creditsUsed: number;
  creditsLimit: number;
}

export default function InputScreen({
  open,
  onClose,
  onPersonaCreated,
  plan,
  creditsUsed,
  creditsLimit,
}: InputScreenProps) {
  const [coreDirective, setCoreDirective] = useState("");
  const [archetype, setArchetype] = useState<string | null>(null);
  const [niche, setNiche] = useState<string | null>(null);
  const [vibes, setVibes] = useState<string[]>([]);
  const [gender, setGender] = useState<string>("Female");
  const [ageRange, setAgeRange] = useState<string>("25-30");
  const [ethnicity, setEthnicity] = useState<string>("Mixed-Ambiguous");
  const [platforms, setPlatforms] = useState<string[]>(["Instagram", "TikTok"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showUpgrade, setShowUpgrade] = useState(false);

  if (!open) return null;

  const nearOrOverLimit =
    creditsLimit > 0 && creditsUsed >= creditsLimit;

  const remaining =
    creditsLimit > 0 ? Math.max(creditsLimit - creditsUsed, 0) : null;

  const disabled =
    !archetype || !niche || vibes.length === 0 || loading || nearOrOverLimit;

  function toggleVibe(v: string) {
    setVibes((prev) => {
      if (prev.includes(v)) {
        return prev.filter((x) => x !== v);
      }
      if (prev.length >= 3) return prev;
      return [...prev, v];
    });
  }

  function togglePlatform(p: string) {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (nearOrOverLimit) {
      setShowUpgrade(true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          archetype,
          niche,
          vibes,
          gender,
          ageRange,
          ethnicity,
          platforms,
          description: coreDirective,
        }),
      });

      if (!res.ok) {
        if (res.status === 402) {
          setShowUpgrade(true);
          return;
        }
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Unable to synthesize human.");
      }

      const data = (await res.json()) as {
        persona: PersonaRecord;
      };

      onPersonaCreated(data.persona);
      onClose();
    } catch (err: any) {
      setError(err.message ?? "Unable to synthesize human.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/80">
        <div className="absolute inset-0 scanlines pointer-events-none" />
        <div className="relative z-10 max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto cyber-scroll">
          <CyberPanel className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <Badge>⚡ NEW SYNTHESIS</Badge>
                <h2 className="mt-2 font-heading text-lg tracking-[0.2em] uppercase">
                  CONFIGURE HUMAN DNA
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Pick archetype, vibes, and demographics. The lab will handle
                  content strategy, DNA Lock, and photo prompts.
                </p>
              </div>
              <button
                type="button"
                className="text-slate-400 hover:text-cyan text-sm"
                onClick={onClose}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 text-xs">
                  Core Directive (optional)
                </label>
                <textarea
                  value={coreDirective}
                  onChange={(e) => setCoreDirective(e.target.value)}
                  rows={3}
                  className="w-full rounded-md bg-black/40 border border-border/80 px-3 py-2 text-xs outline-none focus:border-cyan focus:ring-1 focus:ring-cyan"
                  placeholder="Example: Cyberpunk biohacker living in Tokyo, obsessed with sleep tracking and nootropics, mentors burnt-out founders."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-slate-300 text-xs">Archetype *</p>
                  <div className="grid grid-cols-2 gap-2">
                    {ARCHETYPES.map((a) => (
                      <button
                        type="button"
                        key={a}
                        onClick={() => setArchetype(a)}
                        className={`rounded-md border px-2 py-2 text-[11px] text-left ${
                          archetype === a
                            ? "border-cyan bg-cyan/10 text-cyan"
                            : "border-border/70 bg-black/40 text-slate-300 hover:border-cyan/60"
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-slate-300 text-xs">Target Domain / Niche *</p>
                  <div className="grid grid-cols-2 gap-2">
                    {NICHES.map((n) => (
                      <button
                        type="button"
                        key={n}
                        onClick={() => setNiche(n)}
                        className={`rounded-md border px-2 py-2 text-[11px] text-left ${
                          niche === n
                            ? "border-pink bg-pink/10 text-pink"
                            : "border-border/70 bg-black/40 text-slate-300 hover:border-pink/60"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-slate-300 text-xs">
                  Neural Vibes (pick up to 3) *
                </p>
                <div className="flex flex-wrap gap-2">
                  {VIBES.map((v) => (
                    <button
                      type="button"
                      key={v}
                      onClick={() => toggleVibe(v)}
                      className={`rounded-full border px-3 py-1 text-[11px] ${
                        vibes.includes(v)
                          ? "border-purple bg-purple/10 text-purple"
                          : "border-border/70 bg-black/40 text-slate-300 hover:border-purple/60"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 text-xs">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full rounded-md bg-black/40 border border-border/80 px-3 py-2 text-xs outline-none focus:border-cyan focus:ring-1 focus:ring-cyan"
                  >
                    {GENDERS.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-300 text-xs">Age Range</label>
                  <select
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.target.value)}
                    className="w-full rounded-md bg-black/40 border border-border/80 px-3 py-2 text-xs outline-none focus:border-cyan focus:ring-1 focus:ring-cyan"
                  >
                    {AGE_RANGES.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-300 text-xs">
                    Ethnicity / Look
                  </label>
                  <select
                    value={ethnicity}
                    onChange={(e) => setEthnicity(e.target.value)}
                    className="w-full rounded-md bg-black/40 border border-border/80 px-3 py-2 text-xs outline-none focus:border-cyan focus:ring-1 focus:ring-cyan"
                  >
                    {ETHNICITIES.map((e) => (
                      <option key={e}>{e}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-slate-300 text-xs">
                  Platform Focus (optional, multi-select)
                </p>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => togglePlatform(p)}
                      className={`rounded-full border px-3 py-1 text-[11px] ${
                        platforms.includes(p)
                          ? "border-cyan bg-cyan/10 text-cyan"
                          : "border-border/70 bg-black/40 text-slate-300 hover:border-cyan/60"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="text-xs text-red border border-red/60 rounded-md px-3 py-2 bg-red/5">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                <div className="text-[11px] text-slate-400">
                  <p>
                    Plan:{" "}
                    <span className="text-cyan font-medium uppercase">
                      {plan}
                    </span>
                  </p>
                  <p>
                    Syntheses used:{" "}
                    <span className="text-cyan">
                      {creditsUsed} / {creditsLimit || "∞"}
                    </span>
                  </p>
                  {remaining !== null && remaining <= 1 && (
                    <p className="text-pink mt-1">
                      {remaining === 1
                        ? "1 free synthesis remaining — upgrades unlock the full lab."
                        : "You have used all syntheses for this period."}
                    </p>
                  )}
                </div>
                <CyberButton
                  type="submit"
                  disabled={disabled}
                  className="min-w-[200px]"
                >
                  {nearOrOverLimit
                    ? "Upgrade to Continue"
                    : "⚡ SYNTHESIZE HUMAN"}
                </CyberButton>
              </div>
            </form>
          </CyberPanel>
        </div>
      </div>
      <LoadingScreen visible={loading} />
      <PricingModal open={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </>
  );
}

