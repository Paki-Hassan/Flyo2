import { NextResponse, type NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isArabic = pathname === '/ar' || pathname.startsWith('/ar/')

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-flyo2-locale', isArabic ? 'ar' : 'en')

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
}
