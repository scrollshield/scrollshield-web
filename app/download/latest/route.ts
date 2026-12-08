import { NextRequest, NextResponse } from 'next/server';
import { SCROLLSHIELD_RELEASE } from '@/lib/config/release';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // Resolves external HTTPS asset URLs directly, or resolves relative paths against the incoming request origin
  const targetUrl = new URL(SCROLLSHIELD_RELEASE.apkUrl, request.url);
  const response = NextResponse.redirect(targetUrl, 307);
  response.headers.set('Cache-Control', 'no-store, max-age=0');
  return response;
}
