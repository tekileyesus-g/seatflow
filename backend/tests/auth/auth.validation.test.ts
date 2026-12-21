import { describe, expect, it } from "vitest";

import {
  passwordSchema,
  registerSchema,
} from "../../src/modules/auth/auth.validation.js";

describe("Password Validation", () => {
  it("should accept a valid password", () => {
    const result = passwordSchema.safeParse("MyVeryStrongUniquePassword123!");

    expect(result.success).toBe(true);
  });

  it("should reject password shorter than 15", () => {
    const result = passwordSchema.safeParse("MyVeryStrong12");

    expect(result.success).toBe(false);
  });

  it("should reject password greater than 128", () => {
    const result = passwordSchema.safeParse(
      "qwertyuiopasdfghjkl;zxcvbnm,asdfghjklwwertyuioasdfghjklzxcvbnmasdfghjkwertyuio`1234567890qwertyuiopasdfghjklzxcvbnmasdfghjklqwertyuio12345678900987654321123456789009876543211234567890987654322112345678909876543234567890987654323456789098765432",
    );

    expect(result.success).toBe(false);
  });

  it("should allow spaces in passwords without modifying them", () => {
    const password = "My Strong Password123!";

    const result = passwordSchema.safeParse(password);

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data).toBe(password);
    }
  });
});

describe("Registration Validation", () => {
  const validInput = {
    fullName: "Teki Getachew",
    email: "TEKI@EXAMPLE.COM",
    password: "MyVeryStrongUniquePassword123!",
  };

  it("should accept valid registration data", () => {
    const result = registerSchema.safeParse(validInput);

    expect(result.success).toBe(true);
  });

  it("should normalize email to lowercase", () => {
    const result = registerSchema.safeParse(validInput);

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.email).toBe("teki@example.com");
    }
  });

  it("should reject invalid email addresses", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      email: "invalid-email",
    });

    expect(result.success).toBe(false);
  });

  it("should reject missing required fields", () => {
    const result = registerSchema.safeParse({
      email: validInput.email,
    });

    expect(result.success).toBe(false);
  });

  it("should trim full names", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      fullName: "  Teki Getachew  ",
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.fullName).toBe("Teki Getachew");
    }
  });
});
