import { z } from "zod";

const userSchema = z.object({
  fullName: z.string(),
  email: z.email(),
  age: z.number(),
  isActive: z.boolean(),
});

const user = {
  fullName: "Tekileyesus",
  email: "tekileyesus@example.com",
  age: 20,
  isActive: true,
};

const result = userSchema.safeParse(user);

if (result.success) {
  console.log("User data is valid:", result.data);
} else {
  console.error("User data is invalid:", result.error.issues);
}
