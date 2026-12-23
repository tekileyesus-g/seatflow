import {
  randomBytes,
  createHash,
} from "node:crypto";

import { signAccessToken } from "./token.service.js";

export function generateRefreshToken(): string {
  return randomBytes(32).toString("hex");
}

export function hashRefreshToken(token: string): string {
  return createHash("sha256")
    .update(token)
    .digest("hex");
}

export async function createLoginTokens(userId: string) {
  const refreshToken = generateRefreshToken();

  const refreshTokenHash = hashRefreshToken(refreshToken);

  const accessToken = await signAccessToken(userId);

  // Next: persist refreshTokenHash in PostgreSQL
  // using the sessions repository.

  return {
    accessToken,
    refreshToken,
    refreshTokenHash,
  };
}
