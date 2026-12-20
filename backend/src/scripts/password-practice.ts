import {
  hashPassword,
  verifyPassword,
} from "../modules/auth/password.service.js";

async function passwordPractice(): Promise<void> {
  const password = "MyStrongPassword123!";

  // Hash the original password
  const passwordHash = await hashPassword(password);

  console.log("Generated password hash:");
  console.log(passwordHash);

  // Verify the correct password
  const isCorrect = await verifyPassword(password, passwordHash);

  console.log("Correct hash password :", isCorrect);

  // Verify an incorrect password
  const isInCorrect = await verifyPassword("teki097055", passwordHash);

  console.log("Incorrect hash password :", isInCorrect);
}

passwordPractice().catch((error: unknown) => {
  console.error("Password practice failed:", error);
  process.exitCode = 1;
});
