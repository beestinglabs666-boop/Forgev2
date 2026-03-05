import Link from "next/link";
import Particles from "./Particles";
import { CyberButton, CyberPanel, Badge } from "./CyberUI";

const faqs = [
  {
    q: "What makes DNAi Humans different?",
    a: "We focus on the strategy layer — the DNA. You get content pillars, a 30-day calendar, monetization roadmaps, and DNA-locked image prompts, not just a talking avatar.",
  },
  {
    q: "Do I need any AI tools to use this?",
    a: "No. We include one-click image generation via Flux Pro and copyable prompts that work in any major AI image generator.",
  },
  {
    q: "Can I use these personas commercially?",
    a: "Yes. Each persona is designed for real-world campaigns and monetization, and you can deploy them across your brand channels.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes. You get 3 free syntheses and a single free image generation to experience the full lab before upgrading.",
  },
  {
    q: "Will personas look consistent across images?",
    a: "Yes. The DNA Lock system encodes a hyper-detailed description so any compatible image generator can recreate the same human over and over.",
  },
  {
    q: "Can agencies use this with clients?",
    a: "Absolutely. The Agency plan is made for multi-client use and white-label exports.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Particles />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-bg/90 to-black/95" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-10 space-y-24">
        {/* Hero */}
        <section className="flex flex-col md:flex-row items-center gap-10 pt-6">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 mb-3">
              <Badge>🧬 DNAI HUMANS LAB</Badge>
              <span className="text-xs text-cyan/70">
                STRATEGY-FIRST AI INFLUENCERS
              </span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl tracking-[0.18em] uppercase animate-[glow_3s_ease-in-out_infinite]">
              ENGINEER YOUR AI INFLUENCER
            </h1>
            <p className="text-sm md:text-base text-slate-300 max-w-xl">
              From DNA parameters to deployment-ready persona in under 60
              seconds. Photos, content strategy, 30-day calendar, monetization
              roadmap — all synthesized inside a cyberpunk lab.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/login">
                <CyberButton size="lg">START FOR FREE</CyberButton>
              </Link>
              <a href="#demo">
                <CyberButton variant="secondary" size="lg">
                  SEE DEMO
                </CyberButton>
              </a>
              <span className="text-xs text-slate-400">
                No credit card required. 3 free syntheses + 1 image.
              </span>
            </div>
            <div className="flex items-center gap-3 pt-4 text-xs text-slate-400">
              <span className="inline-flex h-2 w-2 rounded-full bg-green animate-pulse" />
              <span>SYNTHESIS LAB ONLINE — READY FOR YOUR NEXT HUMAN</span>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <CyberPanel className="p-6 md:p-8 animate-[assemble_0.9s_ease-out_forwards]">
              <div className="flex items-center justify-between mb-4">
                <Badge color="purple">LIVE DEMO</Badge>
                <span className="text-xs text-slate-400">
                  &lt;DNA_SEQUENCE/&gt;
                </span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-14 w-14 rounded-full border border-cyan flex items-center justify-center text-3xl animate-[float_3s_ease-in-out_infinite]">
                  🧬
                </div>
                <div>
                  <p className="font-heading text-xs tracking-[0.22em] text-cyan">
                    SAMPLE HUMAN
                  </p>
                  <p className="text-sm text-slate-200">
                    @neon_biooracle • Tech &amp; Biohacking
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-2">
                  <p className="text-slate-400 uppercase tracking-[0.16em]">
                    Personality
                  </p>
                  <p className="text-slate-200">
                    Confident, teasing, science-obsessed. Talks like a friend
                    who hacks their biology on weekends.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-slate-400 uppercase tracking-[0.16em]">
                    DNA Lock
                  </p>
                  <p className="text-slate-200 line-clamp-4">
                    Hyper-detailed visual DNA string that locks in skin tone,
                    bone structure, hair, clothing, and accessories for perfect
                    image consistency.
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border/70 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  30-day calendar • 5 voice samples • 6 seed photos
                </span>
                <Link href="/login">
                  <span className="text-cyan hover:text-pink cursor-pointer">
                    RUN YOUR FIRST SEQUENCE →
                  </span>
                </Link>
              </div>
            </CyberPanel>
          </div>
        </section>

        {/* Social proof */}
        <section className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <span className="text-cyan font-medium">1,200+ creators</span>
            <span>already prototyping AI humans with DNAi.</span>
          </div>
          <div className="flex flex-wrap gap-4 opacity-80">
            <span>⚡ Growth agencies</span>
            <span>🎥 UGC studios</span>
            <span>🏛 Luxury brands</span>
            <span>🧪 Indie hackers</span>
          </div>
        </section>

        {/* How it works */}
        <section id="demo" className="space-y-10">
          <h2 className="font-heading text-2xl md:text-3xl tracking-[0.18em] uppercase">
            HOW THE LAB WORKS
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <CyberPanel className="p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚙️</span>
                <p className="font-heading text-xs tracking-[0.18em] uppercase text-cyan">
                  1 • CONFIGURE DNA
                </p>
              </div>
              <p className="text-sm text-slate-300">
                Pick archetype, niche, neural vibes, demographics, and core
                directive. This feeds the influencer architect model.
              </p>
            </CyberPanel>
            <CyberPanel className="p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <p className="font-heading text-xs tracking-[0.18em] uppercase text-cyan">
                  2 • AI SYNTHESIZES
                </p>
              </div>
              <p className="text-sm text-slate-300">
                Claude sonnet builds a fully-fleshed persona: bio, voice, DNA
                Lock, content pillars, calendar, captions, and revenue streams.
              </p>
            </CyberPanel>
            <CyberPanel className="p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🚀</span>
                <p className="font-heading text-xs tracking-[0.18em] uppercase text-cyan">
                  3 • DEPLOY &amp; MONETIZE
                </p>
              </div>
              <p className="text-sm text-slate-300">
                Generate seed photos, export everything, and plug your human
                into content schedulers, chatbots, and funnel pages.
              </p>
            </CyberPanel>
          </div>
        </section>

        {/* Feature grid */}
        <section className="space-y-10">
          <h2 className="font-heading text-2xl md:text-3xl tracking-[0.18em] uppercase">
            BUILT FOR CREATOR OPERATORS
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              [
                "🧬 DNA Lock System",
                "One description. Infinite consistent photos.",
              ],
              [
                "📸 Real AI Photos",
                "Flux Pro v1.1 Ultra at 1536x1536 — studio-grade quality.",
              ],
              [
                "📅 30-Day Calendar",
                "A themed, week-by-week content runbook you can actually ship.",
              ],
              [
                "💬 Voice Training Data",
                "Chatbot-ready replies for 5 core fan interactions.",
              ],
              [
                "💰 Revenue Roadmap",
                "Brand deals, digital products, paid communities, affiliates.",
              ],
              [
                "⎘ One-Click Export",
                "Copy or export personas into your own playbooks.",
              ],
            ].map(([title, desc]) => (
              <CyberPanel key={title} className="p-5 space-y-3">
                <p className="font-heading text-xs tracking-[0.18em] uppercase text-cyan">
                  {title}
                </p>
                <p className="text-sm text-slate-300">{desc}</p>
              </CyberPanel>
            ))}
          </div>
        </section>

        {/* Pricing section */}
        <section className="space-y-10">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h2 className="font-heading text-2xl md:text-3xl tracking-[0.18em] uppercase">
              PRICING FOR EVERY LAB
            </h2>
            <Link href="/pricing">
              <CyberButton variant="secondary">VIEW FULL COMPARISON</CyberButton>
            </Link>
          </div>
          <div className="grid md:grid-cols-4 gap-6 text-sm">
            {[
              {
                name: "Free",
                price: "$0",
                tagline: "Prototype 3 humans + 1 image.",
                features: ["3 total syntheses", "1 image generation", "Core DNA Lock"],
              },
              {
                name: "Starter",
                price: "$19/mo",
                tagline: "Solo creators shipping weekly.",
                features: [
                  "15 syntheses / month",
                  "3 images per persona",
                  "Calendar + export",
                ],
              },
              {
                name: "Creator",
                price: "$49/mo",
                tagline: "Serious operators & teams.",
                features: [
                  "50 syntheses / month",
                  "6 images per persona",
                  "Priority generation",
                ],
              },
              {
                name: "Agency",
                price: "$149/mo",
                tagline: "Client work at scale.",
                features: [
                  "Unlimited syntheses",
                  "12 images per persona",
                  "White-label exports",
                ],
              },
            ].map((plan) => (
              <CyberPanel key={plan.name} className="p-5 space-y-4">
                <div className="space-y-1">
                  <p className="font-heading text-xs tracking-[0.18em] uppercase text-cyan">
                    {plan.name}
                  </p>
                  <p className="text-xl font-semibold">{plan.price}</p>
                  <p className="text-xs text-slate-400">{plan.tagline}</p>
                </div>
                <ul className="space-y-1 text-slate-200">
                  {plan.features.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
                <Link href="/login">
                  <CyberButton className="w-full" variant="primary">
                    {plan.name === "Free" ? "START FREE" : "UPGRADE"}
                  </CyberButton>
                </Link>
              </CyberPanel>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-8">
          <h2 className="font-heading text-2xl md:text-3xl tracking-[0.18em] uppercase">
            QUESTIONS FROM THE FUTURE
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            {faqs.map((item) => (
              <CyberPanel key={item.q} className="p-5 space-y-2">
                <p className="text-slate-100 font-medium">{item.q}</p>
                <p className="text-slate-400">{item.a}</p>
              </CyberPanel>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/60 pt-6 pb-4 text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} DNAi Humans Lab. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/pricing" className="hover:text-cyan">
              Pricing
            </Link>
            <Link href="/gallery" className="hover:text-cyan">
              Public Gallery
            </Link>
            <a href="mailto:hello@dnaihumans.com" className="hover:text-cyan">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

