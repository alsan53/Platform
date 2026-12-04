import { NextRequest, NextResponse } from "next/server";
import {
  clearAdminSessionCookie,
  handleAdminLogin,
  isAdminConfigured,
  isValidAdminSession,
} from "@/lib/server/adminAuth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<NextResponse> {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin access is not configured on the server." },
      { status: 503 },
    );
  }

  if (!isValidAdminSession(request)) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({ authenticated: true });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  return handleAdminLogin(request);
}

export async function DELETE(): Promise<NextResponse> {
  const response = new NextResponse(null, { status: 204 });
  clearAdminSessionCookie(response);
  return response;
}
