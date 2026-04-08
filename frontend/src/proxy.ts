import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Auth is handled client-side by AdminGuard via getMe() directly to backend.
// Cookie is set on localhost:8000 (backend domain), so middleware on localhost:3000
// cannot read it — client-side check is the only reliable option.
export function proxy(_request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
