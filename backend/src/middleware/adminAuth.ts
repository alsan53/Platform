import {
  createHmac,
  timingSafeEqual,
} from "node:crypto";
import type { NextFunction, Request, Response } from "express";

const COOKIE_NAME = "yuevent_admin";
const SESSION_TTL_SECONDS = 8 * 60 * 60;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 10;
const loginAttempts = new Map<string, number[]>();

function sessionSecret(): string | null {
  return process.env.ADMIN_SESSION_SECRET || null;
}

function isAdminConfigured(): boolean {
  const password = process.env.ADMIN_PASSWORD;
  const secret = sessionSecret();
  return Boolean(password && password.length >= 12 && secret && secret.length >= 32);
}

function sign(expiry: string, secret: string): string {
  return createHmac("sha256", secret).update(expiry).digest("base64url");
}

function cookieValue(request: Request): string | null {
  const cookies = request.headers.cookie?.split(";") ?? [];
  for (const cookie of cookies) {
    const [name, ...parts] = cookie.trim().split("=");
    if (name === COOKIE_NAME) return parts.join("=") || null;
  }
  return null;
}

function isValidSession(request: Request): boolean {
  const secret = sessionSecret();
  const value = cookieValue(request);
  if (!secret || !value) return false;

  const [expiry, signature, ...extra] = value.split(".");
  if (!expiry || !signature || extra.length > 0) return false;
  const expirySeconds = Number(expiry);
  if (!Number.isSafeInteger(expirySeconds) || expirySeconds <= Date.now() / 1000) {
    return false;
  }

  const expected = Buffer.from(sign(expiry, secret));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

function setSessionCookie(response: Response): void {
  const expiry = String(Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS);
  const secret = sessionSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${expiry}.${sign(expiry, secret)}; HttpOnly; SameSite=Strict; Path=/api; Max-Age=${SESSION_TTL_SECONDS}${secure}`,
  );
}

export function clearSessionCookie(response: Response): void {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/api; Max-Age=0${secure}`,
  );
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

export function createAdminSession(
  request: Request,
  response: Response,
): void {
  const password = process.env.ADMIN_PASSWORD;
  const secret = sessionSecret();
  if (!isAdminConfigured() || !password || !secret) {
    response.status(503).json({
      error: "Admin access is not configured on the server.",
    });
    return;
  }

  const ip = request.ip || request.socket.remoteAddress || "unknown";
  if (isRateLimited(ip)) {
    response.status(429).json({
      error: "Too many login attempts. Try again in 15 minutes.",
    });
    return;
  }

  const supplied =
    request.body &&
    typeof request.body === "object" &&
    typeof request.body.password === "string"
      ? request.body.password
      : "";
  const expectedBuffer = Buffer.from(password);
  const suppliedBuffer = Buffer.from(supplied);
  const matches =
    expectedBuffer.length === suppliedBuffer.length &&
    timingSafeEqual(expectedBuffer, suppliedBuffer);

  if (!matches) {
    response.status(401).json({ error: "Kata sandi admin salah." });
    return;
  }

  loginAttempts.delete(ip);
  setSessionCookie(response);
  response.json({ authenticated: true });
}

export function requireAdmin(
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (!isAdminConfigured()) {
    response.status(503).json({
      error: "Admin access is not configured on the server.",
    });
    return;
  }
  if (!isValidSession(request)) {
    response.status(401).json({ error: "Admin login is required." });
    return;
  }
  next();
}

export function adminSessionStatus(
  request: Request,
  response: Response,
): void {
  if (!isAdminConfigured()) {
    response.status(503).json({
      error: "Admin access is not configured on the server.",
    });
    return;
  }
  if (!isValidSession(request)) {
    response.status(401).json({ authenticated: false });
    return;
  }
  response.json({ authenticated: true });
}
