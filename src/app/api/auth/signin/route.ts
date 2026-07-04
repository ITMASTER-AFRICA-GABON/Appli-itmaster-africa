import { NextRequest, NextResponse } from 'next/server';

// IMPORTANT:
// In a NextAuth Credentials flow, the sign-in request may be posted to this route.
// If this handler only redirects, the browser receives an unexpected flow (often 405/loop).
// Let NextAuth handle the credentials logic via the dynamic [...nextauth] route.

export const runtime = 'nodejs';

// Ne pas intercepter NextAuth ici.
// Les appels NextAuth doivent passer par le handler dynamique [...nextauth].
export async function GET() {
  return NextResponse.json({ error: 'Use NextAuth sign-in endpoint' }, { status: 404 })
}

export async function POST() {
  return NextResponse.json({ error: 'Use NextAuth sign-in endpoint' }, { status: 404 })
}





