import { registerSchema } from "../modules/auth/auth.validation.js";

const result = registerSchema.safeParse({
  fullName: "Teki Getachew",
  email: "TEKI@EXAMPLE.COM",
  password: "MyVeryStrongUniquePassword123!",
});

if (!result.success) {
  console.error(result.error.issues);
} else {
  console.log("Validated data:", result.data);
}
