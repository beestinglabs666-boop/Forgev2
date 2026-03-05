import { CyberButton, CyberPanel, Badge } from "@/components/CyberUI";
import Link from "next/link";

export const metadata = {
  title: "Pricing – DNAi Humans",
};

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="font-heading text-xs tracking-[0.3em] text-cyan uppercase">
            LAB ACCESS PLANS
          </p>
          <h1 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase mt-2">
            PICK YOUR POWER LEVEL
          </h1>
          <p className="text-xs text-slate-400 mt-2 max-w-xl">
            Start free, then scale into plans that unlock higher synthesis
            limits, richer image quotas, and white-label exports for agency
            work.
          </p>
        </div>
        <Link href="/login">
          <CyberButton>GET STARTED</CyberButton>
        </Link>
      </div>

      <div className="grid md:grid-cols-4 gap-4 text-xs">
        <PlanCard
          name="Free"
          price="$0"
          badge="EXPERIMENT"
          highlight={false}
          tagline="Prototype your first humans."
          features={[
            "3 persona syntheses lifetime",
            "1 image generation lifetime",
            "DNA Lock + content calendar",
            "Seed prompts for all scenes",
          ]}
        />
        <PlanCard
          name="Starter"
          price="$19/mo"
          badge="LAUNCH"
          highlight
          tagline="Ideal for solo creators."
          features={[
            "15 syntheses / month",
            "3 images per persona",
            "Full export toolkit",
            "Priority support channel",
          ]}
        />
        <PlanCard
          name="Creator"
          price="$49/mo"
          badge="SCALE"
          highlight={false}
          tagline="Operators running multiple funnels."
          features={[
            "50 syntheses / month",
            "6 images per persona",
            "Faster generation lane",
            "Advanced calendar export",
          ]}
        />
        <PlanCard
          name="Agency"
          price="$149/mo"
          badge="ENTERPRISE LAB"
          highlight={false}
          tagline="Studios and agencies with clients."
          features={[
            "Unlimited syntheses",
            "12 images per persona",
            "White-label PDF exports",
            "Best-effort concierge support",
          ]}
        />
      </div>

      <CyberPanel className="p-5 space-y-2 text-xs">
        <p className="font-heading text-[10px] tracking-[0.24em] uppercase text-cyan">
          METERED BILLING
        </p>
        <p className="text-slate-300">
          Heavy usage beyond plan caps can be billed via Stripe Meters. Images
          are powered by Flux Pro and text by Claude; we surface usage inside
          your Stripe invoices.
        </p>
      </CyberPanel>
    </div>
  );
}

interface PlanCardProps {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  highlight: boolean;
  badge: string;
}

function PlanCard({
  name,
  price,
  tagline,
  features,
  highlight,
  badge,
}: PlanCardProps) {
  return (
    <CyberPanel
      className={`p-4 space-y-3 ${
        highlight ? "border-cyan/80 shadow-[0_0_22px_rgba(0,255,231,0.5)]" : ""
      }`}
    >
      <Badge color={highlight ? "cyan" : "purple"}>{badge}</Badge>
      <div className="space-y-1">
        <p className="font-heading text-[10px] tracking-[0.2em] uppercase text-cyan">
          {name}
        </p>
        <p className="text-lg font-semibold">{price}</p>
        <p className="text-[11px] text-slate-400">{tagline}</p>
      </div>
      <ul className="space-y-1 text-slate-200">
        {features.map((f) => (
          <li key={f}>• {f}</li>
        ))}
      </ul>
      <Link href="/login">
        <CyberButton className="w-full">
          {name === "Free" ? "START FREE" : "CHOOSE PLAN"}
        </CyberButton>
      </Link>
    </CyberPanel>
  );
}

