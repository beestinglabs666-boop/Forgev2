import { createSupabaseServerClient } from "@/lib/supabase-server";
import type { PersonaRecord } from "@/types/schema";
import RevealScreen from "@/components/RevealScreen";

interface PersonaPageProps {
  params: { id: string };
}

export const metadata = {
  title: "Persona – DNAi Humans",
};

export default async function PersonaPage({ params }: PersonaPageProps) {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: persona } = await supabase
    .from("personas")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  if (!persona) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10 text-center text-sm text-slate-400">
        Persona not found.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <RevealScreen
        persona={persona as PersonaRecord}
        plan={profile?.plan ?? "free"}
      />
    </div>
  );
}

