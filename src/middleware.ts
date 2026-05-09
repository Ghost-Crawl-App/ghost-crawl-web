import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.includes(".") // favicon, images, etc.
  ) {
    return NextResponse.next();
  }

  const pathnameIsLocale = locales.some(
    (locale) =>
      pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (!pathnameIsLocale) {
    const url = request.nextUrl.clone();
    url.pathname =
      pathname === "/"
        ? `/${defaultLocale}`
        : `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  const locale = pathname.split("/")[1] ?? defaultLocale;
  const response = NextResponse.next();
  response.headers.set(
    "x-locale",
    locales.includes(locale as (typeof locales)[number])
      ? locale
      : defaultLocale,
  );
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
