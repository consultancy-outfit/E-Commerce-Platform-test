import { loadStripe, type Stripe } from '@stripe/stripe-js';

/**
 * Stripe.js is loaded once and reused. Card details are collected by Stripe
 * Elements directly into Stripe's hosted fields — raw card data never reaches
 * the Next.js server or the NestJS backend (FSD §4.4).
 */
let stripePromise: Promise<Stripe | null> | undefined;

export function getStripe(): Promise<Stripe | null> {
  if (!stripePromise) {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!publishableKey) {
      throw new Error('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set');
    }
    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
}
