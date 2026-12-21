import {
  hashPassword,
  verifyPassword,
} from "../src/modules/auth/password.service.js";

import { describe, it, expect } from "vitest";

describe("Password Service", () => {
  const password = "MyVeryStrongUniquePassword123!";

  it("should generate an Argon2id hash", async () => {
    const hash = await hashPassword(password);

    expect(hash).toContain("$argon2id$");
    expect(hash).not.toBe(password);
  });

  it("should generate different hashes for the same password", async () => {
    const firstHash = await hashPassword(password);
    const secondHash = await hashPassword(password);

    expect(firstHash).not.toBe(secondHash);
  });

  it("should verify the correct password", async () => {
    const hash = await hashPassword(password);

    const result = await verifyPassword(hash, password);

    expect(result).toBe(true);
  });

  it("should reject an incorrect passsword", async () => {
    const hash = await hashPassword(password);

    const result = await verifyPassword("wrongPassword123!", hash);

    expect(result).toBe(false);
  });

  it("should reject an invalid encoded hash ", async () => {
    const result = await verifyPassword(password, "invalid-hash");

    expect(result).toBe(false);
  });

  it("should distinguish passswords containing different spaces", async () => {
    const original = "My Password123";

    const hash = await hashPassword(original);

    expect(await verifyPassword(original, hash)).toBe(true);

    expect(await verifyPassword("MyPassword123", hash)).toBe(false);
  });
});
