import createMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import {secret} from "@/lib/secret";
import {routing} from "@/i18n/routing";
import {ADMIN} from "@/helpers/constants";

// Next-intl middleware s routing
const intlProxy = createMiddleware(routing);

export async function proxy(request: NextRequest) {
    const response = intlProxy(request);

    const pathname = request.nextUrl.pathname;

    const isAdminRoute = pathname.includes(ADMIN) || pathname === ADMIN;


    if (isAdminRoute) {
        const token = request.cookies.get('session')?.value;

        if (!token) {
            const locale = pathname.startsWith('/en') ? 'en' : 'cs';
            const loginUrl = locale === 'cs' ? '/login' : '/en/login';
            return NextResponse.redirect(new URL(loginUrl, request.url));
        }

        try {
            await jwtVerify(token, secret);
        } catch (error) {
            const locale = pathname.startsWith('/en') ? 'en' : 'cs';
            const loginUrl = locale === 'cs' ? '/login' : '/en/login';
            return NextResponse.redirect(new URL(loginUrl, request.url));
        }
    }

    return response;
}

export const config = {
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};