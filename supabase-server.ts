import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { generateFalImage } from "@/lib/fal";
import type { PlanId } from "@/lib/stripe";
import { PLAN_LIMITS } from "@/lib/stripe";

interface GenerateImageBody {
  personaId: string;
  seedIndex: number;
}

export async function POST(req: Request) {
  try {
    const supabase = createSupabaseServerClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      console.error("Supabase getUser error", userError);
    }

    if (!user) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 }
      );
    }

    const body = (await req.json()) as Partial<GenerateImageBody>;
    if (!body.personaId || typeof body.seedIndex !== "number") {
      return NextResponse.json(
        { error: "personaId and seedIndex are required" },
        { status: 400 }
      );
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      console.error("Profile fetch error", profileError);
      return NextResponse.json(
        { error: "Profile not found" },
        { status: 400 }
      );
    }

    const plan: PlanId = (profile.plan as PlanId) ?? "free";

    // Fetch persona belonging to this user
    const { data: persona, error: personaError } = await supabase
      .from("personas")
      .select("*")
      .eq("id", body.personaId)
      .eq("user_id", user.id)
      .single();

    if (personaError || !persona) {
      console.error("Persona fetch error", personaError);
      return NextResponse.json(
        { error: "Persona not found" },
        { status: 404 }
      );
    }

    const seedPhotos = (persona.seed_photos as unknown as Array<{
      scene: string;
      platform: string;
      aspect: string;
      prompt: string;
    }>) ?? [];

    if (
      body.seedIndex < 0 ||
      body.seedIndex >= seedPhotos.length ||
      !seedPhotos[body.seedIndex]
    ) {
      return NextResponse.json(
        { error: "Invalid seed index" },
        { status: 400 }
      );
    }

    const currentPersonaImages: Array<unknown> =
      (persona.generated_images as unknown as Array<unknown>) ?? [];

    // Free plan special rule: 1 image generation lifetime across all personas
    if (plan === "free") {
      const { data: allPersonas, error: allPersonasError } = await supabase
        .from("personas")
        .select("generated_images")
        .eq("user_id", user.id);

      if (allPersonasError) {
        console.error("All personas fetch error", allPersonasError);
        return NextResponse.json(
          { error: "Unable to check image quota" },
          { status: 500 }
        );
      }

      const totalImages = (allPersonas ?? []).reduce((acc, p) => {
        const imgs = (p.generated_images as unknown as Array<unknown>) ?? [];
        return acc + imgs.length;
      }, 0);

      if (totalImages >= 1) {
        return NextResponse.json(
          {
            error:
              "Free plan includes 1 image generation lifetime. Upgrade to generate more images.",
          },
          { status: 402 }
        );
      }
    } else {
      // Paid plans: enforce per-persona image limits
      const limits = PLAN_LIMITS[plan];
      if (
        typeof limits.imagesPerPersona === "number" &&
        currentPersonaImages.length >= limits.imagesPerPersona
      ) {
        return NextResponse.json(
          {
            error:
              "Image limit reached for this persona on your current plan. Upgrade to generate more images.",
          },
          { status: 402 }
        );
      }
    }

    const seed = seedPhotos[body.seedIndex];
    const dnaLock: string = (persona.dna_lock as string) ?? "";

    const fullPrompt = dnaLock
      ? `${dnaLock}. ${seed.prompt}`
      : seed.prompt;

    const imageUrl = await generateFalImage({
      prompt: fullPrompt,
      aspect: seed.aspect,
    });

    const updatedImages = [
      ...currentPersonaImages,
      {
        url: imageUrl,
        scene: seed.scene,
        created_at: new Date().toISOString(),
      },
    ];

    const { error: updateError } = await supabase
      .from("personas")
      .update({ generated_images: updatedImages })
      .eq("id", body.personaId);

    if (updateError) {
      console.error("Update persona images error", updateError);
      return NextResponse.json(
        { error: "Failed to save generated image" },
        { status: 500 }
      );
    }

    const limits = PLAN_LIMITS[plan];
    const remaining =
      plan === "free"
        ? 0
        : Math.max(
            (limits.imagesPerPersona ?? 0) - updatedImages.length,
            0
          );

    return NextResponse.json({
      imageUrl,
      remaining,
    });
  } catch (error) {
    console.error("generate-image POST error", error);
    return NextResponse.json(
      { error: "Unexpected error generating image" },
      { status: 500 }
    );
  }
}

