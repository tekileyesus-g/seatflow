import { createUser, findUserByEmail } from "./auth.repository.js";

import { hashPassword, verifyPassword } from "./password.service.js";

import type { LoginInput, RegisterInput } from "./auth.validation.js";

export class AuthError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "AuthError";
  }
}

function isUniqueViolation(error: unknown): boolean {
  let current = error;

  // Drizzle/database drivers can wrap the original
  // PostgreSQL error inside a cause property.
  for (let i = 0; i < 4 && current instanceof Error; i++) {
    if ("code" in current && current.code === "23505") {
      return true;
    }

    current = current.cause;
  }

  return false;
}

export async function registerUser(input: RegisterInput) {
  const existingUser = await findUserByEmail(input.email);

  if (existingUser) {
    throw new AuthError(409, "Email is already registered");
  }

  const passwordHash = await hashPassword(input.password);

  try {
    const user = await createUser({
      fullName: input.fullName,
      email: input.email,
      passwordHash,
    });

    return user;
  } catch (error) {
    // The unique database constraint is the final
    // protection against concurrent duplicate registrations.
    if (isUniqueViolation(error)) {
      throw new AuthError(409, "Email is already registered");
    }

    throw error;
  }
}

export async function loginUser(input: LoginInput) {
  const user = await findUserByEmail(input.email);

  if (!user || !user.isActive) {
    throw new AuthError(401, "Invalid email or password");
  }

  const isPasswordValid = await verifyPassword(
    input.password,
    user.passwordHash,
  );

  if (!isPasswordValid) {
    throw new AuthError(401, "Invalid email or password");
  }

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    isActive: user.isActive,
  };
}
