import { NextRequest, NextResponse } from 'next/server';
import { verifyUser } from '@/lib/db';
import { createSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { username, pin } = body;

        if (!username || !pin) {
            return NextResponse.json(
                { error: 'Username and PIN are required' },
                { status: 400 }
            );
        }

        const user = await verifyUser(username, pin);

        if (!user) {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            );
        }

        // Create session token
        const token = await createSession({
            username: user.username,
            fullName: user.fullName,
            email: user.email,
        });

        const response = NextResponse.json({
            success: true,
            user: {
                username: user.username,
                fullName: user.fullName,
                email: user.email,
            },
        });

        response.cookies.set('session', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24,
            path: '/',
        });

        return response;
    } catch (error) {
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}