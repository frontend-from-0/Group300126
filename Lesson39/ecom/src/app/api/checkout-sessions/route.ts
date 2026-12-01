import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';

import { stripe } from '@/lib/stripe';
import { createCheckoutSessionData } from '@/lib/validation/product';

function parseFormValues(formData: FormData) {
  return {
    stripePriceId: String(formData.get('stripePriceId') ?? ''),
    quantity: String(formData.get('quantity') ?? ''),
  };
}

export async function POST(request: NextRequest) {
  try {
    const headersList = await headers();
    const origin = headersList.get('origin');
    const formData = await request.formData();
    const formValues = parseFormValues(formData);
    const parsed = createCheckoutSessionData.safeParse(formValues);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Incorrect line items data provided' },
        { status: 400 },
      );
    }

    const lineItems = [
      {
        price: parsed.data.stripePriceId,
        quantity: parsed.data.quantity,
      },
    ];

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: 'payment',
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      // cancel_url: `${origin}/`
    });

    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 },
    );
  }
}

// Example endoing, do not add it to your own project!
export function GET() {
  const data = [
    {
      name: 'John',
      email: 'john@gmail.com',
    },
    {
      name: 'Jane',
      email: 'jane@gmail.com',
    },
  ];
  return NextResponse.json({ message: 'Checkout enpoint', data: data });
}

// https://checkout.stripe.com/g/pay/cs_test_a0THJ6f11bce6LWw2mnJsoaBBAq0z7c6r9xJL5H8hGFW2v8zh9V2TFYrTO#fidnandhYHdWcXxpYCc%2FJ2FgY2RwaXEnKSdicyc%2FNiknZHVsTmB8Jz8ndW5acWB2cVowNFdpZlE1VGxxTXFmcVNQUX9yaVFuM0dOTl1nVFU0VHJPXWpHQURoMTY1MXJdXElid2NpbVZdTldyVHJyNU5OdG9NN3wwT2lPcmNUaWhSRkhsZnMwY043NTU1RFdvQUBmakInKSdjd2poVmB3c2B3Jz9xd3BgKSdnZGZuYndqcGthRmppancnPycmY2NjY2NjJyknaWR8anBxUXx1YCc%2FJ3Zsa2JpYFpscWBoJ3gl

//http://localhost:3000/success?session_id=cs_test_a0THJ6f11bce6LWw2mnJsoaBBAq0z7c6r9xJL5H8hGFW2v8zh9V2TFYrTO

// http://localhost:3000/checkout/success?session_id=cs_test_a0vW18HYKmWAJsfHNeEItru5cOBqcTXo0le1vvaNOJanNKHLSG4r9jNQYO
