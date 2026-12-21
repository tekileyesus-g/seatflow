import { eq } from "drizzle-orm";
import { db } from "../../database/index.js";
import { users } from "../../database/schema/users.js";
import { sql } from "drizzle-orm";

export async function findUserByEmail(email: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(sql`lower(${users.email}) = ${email}`)
    .limit(1);

  return user ?? null;
}

export async function createUser(data: {
  fullName: string;
  email: string;
  passwordHash: string;
}) {
  const [user] = await db
    .insert(users)
    .values({
      fullName: data.fullName,
      email: data.email,
      passwordHash: data.passwordHash,
    })
    .returning({
      id: users.id,
      fullName: users.email,
      isActive: users.isActive,
      createdAt: users.createdAt,
    });

  return user;
}
