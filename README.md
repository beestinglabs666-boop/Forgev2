import { CyberButton, CyberPanel, Badge } from "./CyberUI";
import type { PersonaRecord } from "@/types/schema";
import Image from "next/image";
import { useState } from "react";
import PricingModal from "./PricingModal";

interface RevealScreenProps {
  persona: PersonaRecord;
  plan: string;
}

type TabKey = "overview" | "posts" | "calendar" | "voice" | "seeds";

export default function RevealScreen({ persona, plan }: RevealScreenProps) {
  const [active, setActive] = useState<TabKey>("overview");
  const [copyLabel, setCopyLabel] = useState("EXPORT ALL");
  const [showUpgrade, setShowUpgrade] = useState(false);

  const captions = (persona.captions as any[]) ?? [];
  const revenueStreams = (persona.revenue_streams as any[]) ?? [];
  const voiceSamples = (persona.voice_samples as any[]) ?? [];
  const contentCalendar = (persona.content_calendar as any[]) ?? [];
  const seedPhotos = (persona.seed_photos as any[]) ?? [];
  const generatedImages = (persona.generated_images as any[]) ?? [];

  async function handleExportAll() {
    const payload = {
      handle: persona.handle,
      username: persona.username,
      bio: persona.bio,
      niche: persona.niche,
      archetype: persona.archetype,
      personality: persona.personality,
      voice_tone: persona.voice_tone,
      aesthetic: persona.aesthetic,
      target_audience: persona.target_audience,
      dna_lock: persona.dna_lock,
      captions,
      revenue_streams: revenueStreams,
      voice_samples: voiceSamples,
      content_calendar: contentCalendar,
      seed_photos: seedPhotos,
    };
    await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopyLabel("COPIED ✓");
    setTimeout(() => setCopyLabel("EXPORT ALL"), 2000);
  }

  async function handleCopy(text: string) {
    await navigator.clipboard.writeText(text);
  }

  async function handleGenerateImage(index: number) {
    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personaId: persona.id, seedIndex: index }),
      });
      if (!res.ok) {
        if (res.status === 402) {
          setShowUpgrade(true);
          return;
        }
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Unable to generate image.");
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const _data = await res.json();
      // In a real app we would refresh data; for now rely on page reload.
      window.location.reload();
    } catch (e) {
      setShowUpgrade(true);
    }
  }

  const avatar = persona.avatar_emoji || "🧬";

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <CyberPanel className="p-6 md:p-8 animate-[borderGlow_3s_ease-in-out_infinite]">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="h-24 w-24 rounded-full border-2 border-cyan flex items-center justify-center text-5xl animate-[float_3s_ease-in-out_infinite]">
                {avatar}
              </div>
              <div className="space-y-1">
                <p className="font-heading text-sm tracking-[0.2em] uppercase text-cyan">
                  {persona.handle}
                </p>
                <p className="text-xs text-slate-400">@{persona.username}</p>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {persona.niche && <Badge color="pink">{persona.niche}</Badge>}
                  {persona.archetype && (
                    <Badge color="cyan">{persona.archetype}</Badge>
                  )}
                  <Badge color="purple">DNA LOCK CORE</Badge>
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-2 text-xs text-slate-300">
              {persona.bio && <p>{persona.bio}</p>}
              <div className="flex flex-wrap gap-4 text-[11px] text-slate-400">
                {persona.followers_est && (
                  <span>FOLLOWERS • {persona.followers_est}</span>
                )}
                {persona.posts_per_week && (
                  <span>POSTS/WK • {persona.posts_per_week}</span>
                )}
                {persona.engagement_est && (
                  <span>ENGAGEMENT • {persona.engagement_est}</span>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-auto">
              <CyberButton onClick={handleExportAll}>{copyLabel}</CyberButton>
              <CyberButton
                variant="secondary"
                onClick={() => (window.location.href = "/dashboard")}
              >
                ↺ NEW HUMAN
              </CyberButton>
            </div>
          </div>
        </CyberPanel>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 text-[11px]">
          {[
            ["overview", "OVERVIEW"],
            ["posts", "POSTS"],
            ["calendar", "CALENDAR"],
            ["voice", "VOICE"],
            ["seeds", "SEEDS"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`px-3 py-1 rounded-full border uppercase tracking-[0.18em] ${
                active === key
                  ? "border-cyan bg-cyan/10 text-cyan"
                  : "border-border/70 bg-black/40 text-slate-400 hover:border-cyan/60"
              }`}
              onClick={() => setActive(key as TabKey)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        {active === "overview" && (
          <CyberPanel className="p-5 md:p-6 space-y-4">
            <div className="grid md:grid-cols-4 gap-4 text-xs">
              <StatCard title="PERSONALITY" value={persona.personality} />
              <StatCard title="VOICE TONE" value={persona.voice_tone} />
              <StatCard title="AESTHETIC" value={persona.aesthetic} />
              <StatCard
                title="TARGET AUDIENCE"
                value={persona.target_audience}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-heading text-[10px] tracking-[0.2em] uppercase text-cyan mb-2">
                  CONTENT PILLARS
                </p>
                <div className="flex flex-wrap gap-2">
                  {((persona.content_pillars as any[]) ?? []).map(
                    (p: string) => (
                      <Badge key={p} color="cyan">
                        {p}
                      </Badge>
                    )
                  )}
                </div>
              </div>
              <div>
                <p className="font-heading text-[10px] tracking-[0.2em] uppercase text-cyan mb-2">
                  MONETIZATION
                </p>
                <p className="text-slate-300 text-xs">
                  {persona.monetization}
                </p>
                <div className="mt-2 space-y-1 text-[11px] text-slate-300">
                  {revenueStreams.map((r, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-2 border-b border-border/70 pb-1"
                    >
                      <span className="font-medium">{r.source}</span>
                      <span className="text-cyan">{r.potential}</span>
                      <span className="flex-1 text-right text-slate-400">
                        {r.strategy}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CyberPanel>
        )}

        {active === "posts" && (
          <CyberPanel className="p-5 md:p-6 grid md:grid-cols-2 gap-4 text-xs">
            {captions.map((c, idx) => (
              <div
                key={idx}
                className="border border-border/70 rounded-md p-3 flex flex-col gap-2 bg-black/40"
              >
                <div className="flex items-center justify-between">
                  <Badge color="cyan">{c.type}</Badge>
                  <button
                    type="button"
                    className="text-[11px] text-cyan hover:text-pink"
                    onClick={() => handleCopy(`${c.text}\n\n${c.hashtags}`)}
                  >
                    COPY
                  </button>
                </div>
                <p className="whitespace-pre-wrap text-slate-200">{c.text}</p>
                <p className="text-[11px] text-cyan">{c.hashtags}</p>
              </div>
            ))}
          </CyberPanel>
        )}

        {active === "calendar" && (
          <CyberPanel className="p-5 md:p-6 space-y-4 text-[11px]">
            <div className="grid md:grid-cols-4 gap-4">
              {contentCalendar.map((week, idx) => (
                <div
                  key={idx}
                  className="border border-border/70 rounded-md p-3 bg-black/40"
                >
                  <p className="font-heading text-[10px] tracking-[0.18em] uppercase text-cyan mb-1">
                    WEEK {week.week} — {week.theme}
                  </p>
                  <div className="grid grid-cols-1 gap-1 mt-1">
                    {week.days.map((d: any, di: number) => (
                      <div
                        key={di}
                        className="flex items-start justify-between gap-2 rounded bg-slate-900/60 px-2 py-1"
                      >
                        <span className="text-slate-400">{d.day}</span>
                        <span className={badgeForType(d.type)}>{d.type}</span>
                        <span className="flex-1 text-right text-slate-300">
                          {d.topic}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CyberPanel>
        )}

        {active === "voice" && (
          <CyberPanel className="p-5 md:p-6 space-y-4 text-xs">
            <div className="border border-green/60 rounded-md p-3 bg-green/5">
              <p className="font-heading text-[10px] tracking-[0.18em] uppercase text-green mb-1">
                VOICE TRAINING DATA
              </p>
              <p className="text-slate-200">
                Use these scenario replies to train your AI chatbot or
                fine-tuning run. They preserve tone, slang, and values.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {voiceSamples.map((v, idx) => (
                <div
                  key={idx}
                  className="border border-border/70 rounded-md p-3 bg-black/40 space-y-2"
                >
                  <p className="font-medium text-slate-200">{v.scenario}</p>
                  <p className="text-slate-300">{v.reply}</p>
                  <button
                    type="button"
                    onClick={() => handleCopy(v.reply)}
                    className="text-[11px] text-cyan hover:text-pink"
                  >
                    COPY REPLY
                  </button>
                </div>
              ))}
            </div>
          </CyberPanel>
        )}

        {active === "seeds" && (
          <CyberPanel className="p-5 md:p-6 space-y-4 text-xs">
            <div className="border border-green/70 rounded-md p-3 bg-green/5">
              <p className="font-heading text-[10px] tracking-[0.18em] uppercase text-green mb-1">
                DNA LOCK — CONSISTENT VISUAL IDENTITY
              </p>
              <p className="text-slate-200 mb-2">
                Paste this DNA Lock into every image prompt to keep your human
                visually consistent across campaigns, outfits, and scenes.
              </p>
              <div className="flex items-start justify-between gap-3">
                <p className="flex-1 text-slate-200 whitespace-pre-wrap">
                  {persona.dna_lock}
                </p>
                <CyberButton
                  variant="secondary"
                  size="md"
                  onClick={() =>
                    handleCopy(persona.dna_lock ?? "")
                  }
                >
                  COPY DNA LOCK
                </CyberButton>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {seedPhotos.map((s, idx) => {
                const attached = generatedImages.find(
                  (img: any) => img.scene === s.scene
                );
                const fullPrompt = `${persona.dna_lock ?? ""} ${s.prompt}`;

                return (
                  <div
                    key={idx}
                    className="border border-border/70 rounded-md overflow-hidden bg-black/50"
                  >
                    <div className="p-3 flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-heading text-[10px] tracking-[0.18em] uppercase text-cyan">
                          {s.scene}
                        </p>
                        <Badge color="purple">{s.platform}</Badge>
                      </div>
                      <p className="text-[10px] text-slate-500">
                        Aspect: {s.aspect}
                      </p>
                    </div>
                    <div className="relative h-56 bg-slate-900/70">
                      {attached ? (
                        <Image
                          src={attached.url}
                          alt={s.scene}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-[11px] text-slate-400 px-4 text-center">
                          <p className="mb-2">
                            Image not generated yet. Use the DNA Lock + prompt
                            to render a consistent human.
                          </p>
                          <CyberButton
                            size="md"
                            onClick={() => handleGenerateImage(idx)}
                          >
                            {plan === "free"
                              ? "GENERATE IMAGE (1× FREE)"
                              : "GENERATE IMAGE"}
                          </CyberButton>
                        </div>
                      )}
                    </div>
                    <div className="p-3 space-y-2">
                      <p className="text-[11px] text-slate-300">
                        {s.prompt}
                      </p>
                      <button
                        type="button"
                        className="text-[11px] text-cyan hover:text-pink"
                        onClick={() => handleCopy(fullPrompt)}
                      >
                        COPY FULL PROMPT
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CyberPanel>
        )}
      </div>
      <PricingModal open={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </>
  );
}

function StatCard({ title, value }: { title: string; value: string | null }) {
  return (
    <div className="border border-border/70 rounded-md p-3 bg-black/40">
      <p className="font-heading text-[10px] tracking-[0.2em] uppercase text-cyan mb-1">
        {title}
      </p>
      <p className="text-xs text-slate-200">{value}</p>
    </div>
  );
}

function badgeForType(type: string) {
  const base =
    "rounded-full px-2 py-0.5 border text-[10px] uppercase tracking-[0.16em]";
  switch (type) {
    case "Reel":
      return `${base} border-cyan text-cyan`;
    case "Story":
      return `${base} border-purple text-purple`;
    case "Carousel":
      return `${base} border-pink text-pink`;
    case "Rest":
      return `${base} border-green text-green`;
    case "Live":
      return `${base} border-orange-400 text-orange-300`;
    default:
      return `${base} border-slate-500 text-slate-300`;
  }
}

