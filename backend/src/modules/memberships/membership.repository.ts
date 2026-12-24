
import { and, eq } from "drizzle-orm";

import { db } from "../../database/index.js";
import {
  memberships as businessMemberships,
} from "../../database/schema/memberships.js";

export async function findActiveMembership(
  userId: string,
  businessId: string,
) {
  const [membership] = await db
    .select({
      membershipId: businessMemberships.id,
      userId: businessMemberships.userId,
      businessId: businessMemberships.businessId,
      role: businessMemberships.role,
    })
    .from(businessMemberships)
    .where(
      and(
        eq(businessMemberships.userId, userId),
        eq(businessMemberships.businessId, businessId),
      ),
    )
    .limit(1);

  return membership ?? null;
}
