import { scalekit } from '@/lib/scalekit';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {

  try {

    const { searchParams } = new URL(req.url);

    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`;

    const code = searchParams.get('code');

    if (!code) {
      return NextResponse.json({ message: "code is not found" }, { status: 400 });
    }

    const session = await scalekit.authenticateWithCode(code, redirectUri);

    console.log("Session:", session);

    const response = NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard`);

    response.cookies.set("access_token", session.accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60,
      secure: false,
      path: '/'
    });

    return response;

  } catch (error) {

    console.error("AUTH ERROR:", error);

    return NextResponse.json(
      { message: "Authentication failed", error },
      { status: 500 }
    );

  }
}