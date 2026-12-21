import { describe, it, expect } from "vitest";
import { registerSchema } from "../../src/modules/auth/auth.schema.js";

describe("Register schema", () => {
  it("should accept valid registration data", () => {
    const result = registerSchema.safeParse({
      fullName: "Teki Getachew",
      email: "TEKI@example.com",
      password: "securePass123",
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.email).toBe("teki@example.com");
    }
  });

  it("should reject an invalid email", () => {
    const result = registerSchema.safeParse({
      fullName: "Teki",
      email: "invalid-email",
      password: "securePass123",
    });

    expect(result.success).toBe(false);
  });

  it("should reject a short password", () => {
    const result = registerSchema.safeParse({
      fullName: "Teki",
      email: "teki@example.com",
      password: "123",
    });

    expect(result.success).toBe(false);
  });

  it("should reject a short full name", () => {
    const result = registerSchema.safeParse({
      fullName: "T",
      email: "teki@example.com",
      password: "securePass123",
    });

    expect(result.success).toBe(false);
  });
});
