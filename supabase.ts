import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const maxDuration = 60;

const CLAUDE_PROMPT = (params: {
  archetype: string;
  niche: string;
  vibes: string[];
  gender: string;
  ageRange: string;
  ethnicity: string;
  platforms: string[];
  description: string;
}) => `You are an elite AI Influencer Architect operating inside a cyberpunk DNA synthesis lab. Your output is always pure valid JSON with no markdown, no backticks, no preamble. Start with { and end with }.

Generate a complete, commercially-viable AI influencer persona. Be specific, creative, and detailed. Real-sounding names, authentic voice, niche expertise baked into every field.

Parameters:
- Archetype: ${params.archetype}
- Niche: ${params.niche}
- Vibes: ${params.vibes.join(", ")}
- Gender: ${params.gender}
- Age Range: ${params.ageRange}
- Ethnicity/Look: ${params.ethnicity}
- Platforms: ${params.platforms.join(", ")}
${params.description ? `- Core Directive: ${params.description}` : ""}

Return exactly this JSON structure:
{
  "handle": "Display name, creative and memorable",
  "username": "lowercase_with_underscores",
  "avatar": "single most fitting emoji",
  "bio": "3 sentences. Hook, value prop, CTA. Write like a real Instagram bio.",
  "niche": "the niche",
  "personality": "2-3 sentence personality description, specific and vivid",
  "voiceTone": "e.g. Confident, slightly provocative, uses slang naturally, never corny",
  "aesthetic": "e.g. Dark academia meets streetwear — muted tones, film grain, moody lighting",
  "targetAudience": "2 sentences. Who follows them, why, what they want",
  "contentPillars": ["pillar1", "pillar2", "pillar3", "pillar4"],
  "monetization": "Primary monetization strategy in 1 sentence",
  "followers": "realistic number e.g. 847K",
  "postsPerWeek": "6",
  "engagement": "6.2%",
  "primaryColor": "#hexcode matching their vibe",
  "secondaryColor": "#hexcode",
  "dnaLock": "4 detailed sentences precisely describing physical appearance for AI image generation. Include: exact skin tone with undertones, precise facial features (jaw shape, eye shape, nose, lips), specific hair (length, texture, color, style), body type, signature clothing style, and 2-3 always-present accessories. Detailed enough that any AI image generator produces a consistent person every time.",
  "captions": [
    {"type": "Reel", "text": "Full caption, authentic voice, 3-5 sentences with line breaks", "hashtags": "#tag1 #tag2 #tag3 #tag4 #tag5"},
    {"type": "Story", "text": "Conversational, short, punchy", "hashtags": "#tag1 #tag2"},
    {"type": "Carousel", "text": "Educational or listicle style opener", "hashtags": "#tag1 #tag2 #tag3"},
    {"type": "Photo Drop", "text": "Aesthetic, minimal, mood-setting", "hashtags": "#tag1 #tag2"},
    {"type": "Collab", "text": "Partnership announcement style", "hashtags": "#tag1 #tag2 #tag3"}
  ],
  "revenueStreams": [
    {"source": "Brand Partnerships", "potential": "$3K-12K/post", "strategy": "1 sentence on how they land these"},
    {"source": "Digital Products", "potential": "$2K-8K/month", "strategy": "what they sell"},
    {"source": "Paid Community", "potential": "$1K-5K/month", "strategy": "platform and offer"},
    {"source": "Affiliate Marketing", "potential": "$500-3K/month", "strategy": "which programs"}
  ],
  "voiceSamples": [
    {"scenario": "Fan says you changed their life", "reply": "authentic in-character reply, 2-3 sentences"},
    {"scenario": "Announcing limited digital product drop", "reply": "hype, urgency, in character"},
    {"scenario": "Someone in comments says you are fake", "reply": "clap back, in character, not aggressive"},
    {"scenario": "Monday morning motivation post", "reply": "in voice, 2-3 sentences"},
    {"scenario": "Teasing upcoming collab", "reply": "vague, mysterious, builds hype"}
  ],
  "contentCalendar": [
    {"week": 1, "theme": "Establish Authority", "days": [
      {"day": "Mon", "type": "Reel", "topic": "specific topic idea"},
      {"day": "Tue", "type": "Story", "topic": "specific topic idea"},
      {"day": "Wed", "type": "Carousel", "topic": "specific topic idea"},
      {"day": "Thu", "type": "Rest", "topic": "Engage with comments and DMs"},
      {"day": "Fri", "type": "Photo", "topic": "specific topic idea"},
      {"day": "Sat", "type": "Reel", "topic": "specific topic idea"},
      {"day": "Sun", "type": "Live", "topic": "specific topic idea"}
    ]},
    {"week": 2, "theme": "Build Trust", "days": [
      {"day": "Mon", "type": "Reel", "topic": "specific topic idea"},
      {"day": "Tue", "type": "Story", "topic": "specific topic idea"},
      {"day": "Wed", "type": "Carousel", "topic": "specific topic idea"},
      {"day": "Thu", "type": "Rest", "topic": "Engage with comments and DMs"},
      {"day": "Fri", "type": "Photo", "topic": "specific topic idea"},
      {"day": "Sat", "type": "Reel", "topic": "specific topic idea"},
      {"day": "Sun", "type": "Live", "topic": "specific topic idea"}
    ]},
    {"week": 3, "theme": "Drive Desire", "days": [
      {"day": "Mon", "type": "Reel", "topic": "specific topic idea"},
      {"day": "Tue", "type": "Story", "topic": "specific topic idea"},
      {"day": "Wed", "type": "Carousel", "topic": "specific topic idea"},
      {"day": "Thu", "type": "Rest", "topic": "Engage with comments and DMs"},
      {"day": "Fri", "type": "Photo", "topic": "specific topic idea"},
      {"day": "Sat", "type": "Reel", "topic": "specific topic idea"},
      {"day": "Sun", "type": "Live", "topic": "specific topic idea"}
    ]},
    {"week": 4, "theme": "Convert and Monetize", "days": [
      {"day": "Mon", "type": "Reel", "topic": "specific topic idea"},
      {"day": "Tue", "type": "Story", "topic": "specific topic idea"},
      {"day": "Wed", "type": "Carousel", "topic": "specific topic idea"},
      {"day": "Thu", "type": "Rest", "topic": "Engage with comments and DMs"},
      {"day": "Fri", "type": "Photo", "topic": "specific topic idea"},
      {"day": "Sat", "type": "Reel", "topic": "specific topic idea"},
      {"day": "Sun", "type": "Live", "topic": "specific topic idea"}
    ]}
  ],
  "seedPhotos": [
    {"scene": "Hero Shot", "platform": "Instagram Feed", "aspect": "portrait_4_3", "prompt": "photorealistic portrait, [include full dnaLock description here], confident pose, luxury environment, dramatic studio lighting, shot on Sony A7IV 85mm f/1.4, ultra-sharp, editorial quality"},
    {"scene": "Lifestyle Candid", "platform": "Instagram Feed", "aspect": "portrait_4_3", "prompt": "photorealistic candid lifestyle photo, [include full dnaLock description here], natural movement, authentic environment matching niche, golden hour lighting, film grain"},
    {"scene": "Product Feature", "platform": "TikTok Reels", "aspect": "portrait_16_9", "prompt": "photorealistic close-up product shot, [include full dnaLock description here], hands holding or using product, clean background, bright even lighting, commercial photography"},
    {"scene": "Editorial Close-Up", "platform": "Instagram Feed", "aspect": "square_hd", "prompt": "ultra-detailed editorial portrait, [include full dnaLock description here], extreme close-up, striking eye contact, magazine quality, high contrast, Vogue aesthetic"},
    {"scene": "Power Pose", "platform": "Twitter/X Header", "aspect": "landscape_16_9", "prompt": "wide shot power pose, [include full dnaLock description here], commanding stance, architectural background, cinematic lighting, 8K render quality"},
    {"scene": "Nightlife Event", "platform": "Instagram Stories", "aspect": "portrait_16_9", "prompt": "nightlife photography, [include full dnaLock description here], exclusive venue, neon and ambient lighting, candid social moment, high-end event aesthetic"}
  ]
}`;

export async function POST(req: Request) {
  try {
    const supabase = createSupabaseServerClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 400 });
    }

    const plan = profile.plan ?? "free";
    const creditsUsed = profile.credits_used ?? 0;
    const creditsLimit = profile.credits_limit ?? 1;

    // Free plan: 1 synthesis lifetime total
    if (plan === "free" && creditsUsed >= 1) {
      return NextResponse.json(
        { error: "FREE_LIMIT_REACHED", message: "You've used your 1 free synthesis. Upgrade to create more AI Humans." },
        { status: 402 }
      );
    }

    // Paid plans: monthly limit check
    if (plan !== "free") {
      const limits: Record<string, number | "unlimited"> = {
        starter: 15,
        creator: 50,
        agency: Infinity,
      };
      const limit = limits[plan] ?? 1;
      if (limit !== Infinity && creditsUsed >= limit) {
        return NextResponse.json(
          { error: "MONTHLY_LIMIT_REACHED", message: "Monthly synthesis limit reached. Upgrade your plan for more." },
          { status: 402 }
        );
      }
    }

    const body = await req.json();
    const { archetype, niche, vibes, gender, ageRange, ethnicity, platforms, description } = body;

    if (!archetype || !niche || !gender || !ageRange || !ethnicity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 });
    }

    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 8000,
        messages: [{
          role: "user",
          content: CLAUDE_PROMPT({ archetype, niche, vibes: vibes ?? [], gender, ageRange, ethnicity, platforms: platforms ?? [], description: description ?? "" })
        }],
      }),
    });

    if (!anthropicRes.ok) {
      const errText = await anthropicRes.text();
      console.error("Anthropic error:", errText);
      return NextResponse.json({ error: "AI generation failed. Check your API key." }, { status: 500 });
    }

    const anthropicData = await anthropicRes.json();
    const rawText = anthropicData.content
      .map((b: { type: string; text?: string }) => b.type === "text" ? b.text : "")
      .join("");

    const firstBrace = rawText.indexOf("{");
    const lastBrace = rawText.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1) {
      console.error("No JSON in response:", rawText.slice(0, 500));
      return NextResponse.json({ error: "Model returned unexpected format. Try again." }, { status: 500 });
    }

    let persona;
    try {
      persona = JSON.parse(rawText.slice(firstBrace, lastBrace + 1));
    } catch (parseErr) {
      console.error("JSON parse error:", parseErr);
      return NextResponse.json({ error: "Failed to parse AI response. Try again." }, { status: 500 });
    }

    // Save to Supabase
    const { data: savedPersona, error: insertError } = await supabase
      .from("personas")
      .insert({
        user_id: user.id,
        handle: persona.handle,
        username: persona.username,
        avatar_emoji: persona.avatar,
        bio: persona.bio,
        niche: persona.niche,
        archetype: archetype,
        personality: persona.personality,
        voice_tone: persona.voiceTone,
        aesthetic: persona.aesthetic,
        target_audience: persona.targetAudience,
        content_pillars: persona.contentPillars,
        monetization: persona.monetization,
        followers_est: persona.followers,
        posts_per_week: persona.postsPerWeek,
        engagement_est: persona.engagement,
        primary_color: persona.primaryColor,
        secondary_color: persona.secondaryColor,
        dna_lock: persona.dnaLock,
        captions: persona.captions,
        revenue_streams: persona.revenueStreams,
        voice_samples: persona.voiceSamples,
        content_calendar: persona.contentCalendar,
        seed_photos: persona.seedPhotos,
        generated_images: [],
        input_params: { archetype, niche, vibes, gender, ageRange, ethnicity, platforms, description },
        is_public: false,
      })
      .select()
      .single();

    if (insertError || !savedPersona) {
      console.error("Insert error:", insertError);
      return NextResponse.json({ error: "Failed to save persona" }, { status: 500 });
    }

    // Increment credits
    await supabase
      .from("profiles")
      .update({ credits_used: creditsUsed + 1, updated_at: new Date().toISOString() })
      .eq("id", user.id);

    return NextResponse.json({ persona: savedPersona, id: savedPersona.id });

  } catch (err) {
    console.error("Synthesize error:", err);
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
