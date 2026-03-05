import { NextResponse } from "next/server";
import { stripe, getPlanFromPriceId } from "@/lib/stripe";
import { createSupabaseServiceClient } from "@/lib/supabase-server";
import type Stripe from "stripe";

export const maxDuration = 10;

const PLAN_LIMITS: Record<string, { creditsLimit: number }> = {
  free:    { creditsLimit: 1 },
  starter: { creditsLimit: 15 },
  creator: { creditsLimit: 50 },
  agency:  { creditsLimit: 99999 },
};

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Webhook signature error:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = createSupabaseServiceClient();

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.supabase_user_id;
        const planId = session.metadata?.plan_id;

        if (userId && planId) {
          const limits = PLAN_LIMITS[planId] ?? PLAN_LIMITS.free;
          await supabase.from("profiles").update({
            plan: planId,
            stripe_subscription_id: session.subscription as string,
            credits_used: 0,
            credits_limit: limits.creditsLimit,
            billing_period_start: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          }).eq("id", userId);
        }
        break;
      }

      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        const priceId = sub.items.data[0]?.price.id;
        const planId = getPlanFromPriceId(priceId);
        const limits = PLAN_LIMITS[planId] ?? PLAN_LIMITS.free;

        await supabase.from("profiles").update({
          plan: planId,
          credits_limit: limits.creditsLimit,
          updated_at: new Date().toISOString(),
        }).eq("stripe_subscription_id", sub.id);
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        await supabase.from("profiles").update({
          plan: "free",
          stripe_subscription_id: null,
          credits_limit: 1,
          updated_at: new Date().toISOString(),
        }).eq("stripe_subscription_id", sub.id);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        console.warn("Payment failed for customer:", invoice.customer);
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook handler error:", err);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
