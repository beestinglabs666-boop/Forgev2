import { CyberPanel, Badge } from "./CyberUI";
import type { PersonaRecord } from "@/types/schema";
import Link from "next/link";

interface PersonaCardProps {
  persona: PersonaRecord;
}

export default function PersonaCard({ persona }: PersonaCardProps) {
  const avatar = persona.avatar_emoji || "🧬";

  return (
    <Link href={`/dashboard/persona/${persona.id}`}>
      <CyberPanel className="p-4 hover:animate-[borderGlow_2.6s_ease-in-out_infinite] transition-transform hover:scale-[1.01] cursor-pointer">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full border border-cyan flex items-center justify-center text-2xl">
              {avatar}
            </div>
            <div className="space-y-1">
              <p className="font-heading text-xs tracking-[0.16em] uppercase text-cyan">
                {persona.handle}
              </p>
              <p className="text-xs text-slate-400">@{persona.username}</p>
              <div className="flex flex-wrap gap-1.5 text-[10px]">
                {persona.niche && <Badge color="pink">{persona.niche}</Badge>}
                {persona.archetype && (
                  <Badge color="cyan">{persona.archetype}</Badge>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
          <div className="space-x-3">
            {persona.followers_est && (
              <span>Followers: {persona.followers_est}</span>
            )}
            {persona.engagement_est && (
              <span>Engagement: {persona.engagement_est}</span>
            )}
          </div>
          {(persona.generated_images as any)?.length ? (
            <Badge color="green">
              {(persona.generated_images as any).length} images
            </Badge>
          ) : (
            <span className="text-slate-500">No images yet</span>
          )}
        </div>
      </CyberPanel>
    </Link>
  );
}

