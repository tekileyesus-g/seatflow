import { describe, expect, it } from "vitest";

import {
  signAccessToken,
  verifyAccessToken,
} from "../../src/modules/auth/token.service";

describe("Access Token Service", () => {
  it("should generate and verify an access token", async () => {
    const userId = "123e4567-e89b-12d3-a456-426614174000";

    const token = await signAccessToken(userId);

    const result = await verifyAccessToken(token);

    expect(result.userId).toBe(userId);
  });

  it("should reject a modified token", async () => {
    const userId = "123e4567-e89b-12d3-a456-426614174000";

    const token = await signAccessToken(userId);
    const modifiedToken = "${token}modified";

    await expect(verifyAccessToken(modifiedToken)).rejects.toThrow();
  });

  it("should reject an invalid token", async () => {
    await expect(verifyAccessToken("not-a-jwt")).rejects.toThrow();
  });
});
