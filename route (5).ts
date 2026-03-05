import Dashboard from "@/components/Dashboard";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import type { PersonaRecord } from "@/types/schema";

export const metadata = {
  title: "Dashboard – DNAi Humans",
};

export default async function DashboardPage() {
  const supabase = createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    // Middleware should already redirect, but guard anyway.
    return null;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: personas } = await supabase
    .from("personas")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <Dashboard
      initialPersonas={(personas as PersonaRecord[]) ?? []}
      plan={profile?.plan ?? "free"}
      creditsUsed={profile?.credits_used ?? 0}
      creditsLimit={profile?.credits_limit ?? 0}
    />
  );
}

