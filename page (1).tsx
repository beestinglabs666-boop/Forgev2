import { createSupabaseServerClient } from "@/lib/supabase-server";
import { CyberPanel, Badge } from "@/components/CyberUI";
import type { PersonaRecord } from "@/types/schema";
import Link from "next/link";

export const metadata = {
  title: "Public Gallery – DNAi Humans",
};

export default async function GalleryPage() {
  const supabase = createSupabaseServerClient();

  const { data } = await supabase
    .from("personas")
    .select("*")
    .eq("is_public", true)
    .order("created_at", { ascending: false })
    .limit(40);

  const personas = (data as PersonaRecord[]) ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="font-heading text-xs tracking-[0.28em] text-cyan uppercase">
            PUBLIC HUMAN GALLERY
          </p>
          <h1 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase mt-2">
            DNA SEQUENCES FROM THE LAB
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            These personas were made public by their creators. Browse them for
            inspiration, then synthesize your own inside the lab.
          </p>
        </div>
        <Link
          href="/login"
          className="text-xs text-cyan hover:text-pink underline-offset-4 underline"
        >
          Start your own synthesis →
        </Link>
      </div>

      {personas.length === 0 ? (
        <p className="text-xs text-slate-400">
          No public personas yet. Be the first to open-source your human from
          the dashboard.
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-4 text-xs">
          {personas.map((p) => (
            <CyberPanel key={p.id} className="p-4 space-y-2">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full border border-cyan flex items-center justify-center text-2xl">
                  {p.avatar_emoji || "🧬"}
                </div>
                <div>
                  <p className="font-heading text-[11px] tracking-[0.18em] uppercase text-cyan">
                    {p.handle}
                  </p>
                  <p className="text-[11px] text-slate-400">@{p.username}</p>
                </div>
              </div>
              {p.bio && (
                <p className="text-slate-300 text-[11px] line-clamp-3">
                  {p.bio}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5 text-[10px] mt-1">
                {p.niche && <Badge color="pink">{p.niche}</Badge>}
                {p.archetype && <Badge color="cyan">{p.archetype}</Badge>}
              </div>
            </CyberPanel>
          ))}
        </div>
      )}
    </div>
  );
}

