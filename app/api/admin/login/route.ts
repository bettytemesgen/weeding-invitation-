import { NextResponse } from "next/server";
import { cookies } from "next/headers";

// Allowed Admin credentials (can be overridden via environment variables)
const VALID_ADMIN_USERS = [
  {
    username: process.env.ADMIN_USER || "admin",
    password: process.env.ADMIN_PASSWORD || "admin123",
  },
  {
    username: "admin@tiridigital.com",
    password: process.env.ADMIN_PASSWORD || "admin123",
  },
];

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const cleanUser = String(username).trim().toLowerCase();
    const cleanPass = String(password).trim();

    const matched = VALID_ADMIN_USERS.find(
      (u) =>
        u.username.toLowerCase() === cleanUser &&
        u.password === cleanPass
    );

    if (!matched) {
      return NextResponse.json(
        { error: "Invalid username or password. Please try again." },
        { status: 401 }
      );
    }

    // Set secure HTTP-only cookie
    const cookieStore = await cookies();
    cookieStore.set({
      name: "tiri_admin_token",
      value: "authenticated_super_admin_session",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return NextResponse.json({
      success: true,
      message: "Admin authenticated successfully.",
      user: {
        username: matched.username,
        role: "SUPER_ADMIN",
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error during authentication." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("tiri_admin_token");

  if (token && token.value === "authenticated_super_admin_session") {
    return NextResponse.json({ authenticated: true, role: "SUPER_ADMIN" });
  }

  return NextResponse.json({ authenticated: false }, { status: 401 });
}

