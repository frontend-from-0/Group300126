import 'server-only';

import Stripe from 'stripe';

let STRIPE_SECRET_KEY = '';
if (process.env.STRIPE_SECRET_KEY) {
  STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
} else {
  throw new Error('Missing Stripe API Key');
}
export const stripe = new Stripe(STRIPE_SECRET_KEY);
