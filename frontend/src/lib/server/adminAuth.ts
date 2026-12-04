import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "yuevent_admin";
const SESSION_TTL_SECONDS = 8 * 60 * 60;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 10;
const loginAttempts = new Map<string, number[]>();

function sessionSecret(): string | null {
  return process.env.ADMIN_SESSION_SECRET || null;
}

export function isAdminConfigured(): boolean {
  const password = process.env.ADMIN_PASSWORD;
  const secret = sessionSecret();
  return Boolean(
    password && password.length >= 12 && secret && secret.length >= 32,
  );
}

function sign(expiry: string, secret: string): string {
  return createHmac("sha256", secret).update(expiry).digest("base64url");
}

export function isValidAdminSession(request: NextRequest): boolean {
  const secret = sessionSecret();
  const value = request.cookies.get(COOKIE_NAME)?.value;
  if (!secret || !value) return false;

  const [expiry, signature, ...extra] = value.split(".");
  if (!expiry || !signature || extra.length > 0) return false;
  const expirySeconds = Number(expiry);
  if (
    !Number.isSafeInteger(expirySeconds) ||
    expirySeconds <= Date.now() / 1000
  ) {
    return false;
  }

  const expected = Buffer.from(sign(expiry, secret));
  const actual = Buffer.from(signature);
  return (
    expected.length === actual.length && timingSafeEqual(expected, actual)
  );
}

export function getClientIp(request: NextRequest): string {
  const netlifyIp = request.headers.get("x-nf-client-connection-ip");
  if (netlifyIp) return netlifyIp.trim();

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (loginAttempts.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < LOGIN_WINDOW_MS,
  );
  if (recent.length >= MAX_LOGIN_ATTEMPTS) {
    loginAttempts.set(ip, recent);
    return true;
  }
  recent.push(now);
  loginAttempts.set(ip, recent);
  return false;
}

export function applyAdminSessionCookie(response: NextResponse): void {
  const expiry = String(Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS);
  const secret = sessionSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");

  response.cookies.set(COOKIE_NAME, `${expiry}.${sign(expiry, secret)}`, {
    httpOnly: true,
    sameSite: "strict",
    path: "/api",
    maxAge: SESSION_TTL_SECONDS,
    secure: process.env.NODE_ENV === "production",
  });
}

export function clearAdminSessionCookie(response: NextResponse): void {
  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "strict",
    path: "/api",
    maxAge: 0,
    secure: process.env.NODE_ENV === "production",
  });
}

export function requireAdmin(request: NextRequest): NextResponse | null {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin access is not configured on the server." },
      { status: 503 },
    );
  }
  if (!isValidAdminSession(request)) {
    return NextResponse.json(
      { error: "Admin login is required." },
      { status: 401 },
    );
  }
  return null;
}

export async function handleAdminLogin(
  request: NextRequest,
): Promise<NextResponse> {
  const password = process.env.ADMIN_PASSWORD;
  const secret = sessionSecret();
  if (!isAdminConfigured() || !password || !secret) {
    return NextResponse.json(
      { error: "Admin access is not configured on the server." },
      { status: 503 },
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many login attempts. Try again in 15 minutes." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "The message could not be read." },
      { status: 400 },
    );
  }

  const supplied =
    body &&
    typeof body === "object" &&
    "password" in body &&
    typeof body.password === "string"
      ? body.password
      : "";

  const expectedBuffer = Buffer.from(password);
  const suppliedBuffer = Buffer.from(supplied);
  const matches =
    expectedBuffer.length === suppliedBuffer.length &&
    timingSafeEqual(expectedBuffer, suppliedBuffer);

  if (!matches) {
    return NextResponse.json(
      { error: "Kata sandi admin salah." },
      { status: 401 },
    );
  }

  loginAttempts.delete(ip);
  const response = NextResponse.json({ authenticated: true });
  applyAdminSessionCookie(response);
  return response;
}
