import { z } from "zod";
import { desc } from "drizzle-orm";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";

const createInput = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  service: z.string().trim().min(1).max(60),
  budget: z.string().trim().min(1).max(60),
  message: z.string().trim().min(10).max(2000),
});

export const leads = {
  create: base.input(createInput).handler(async ({ input }) => {
    const [lead] = await db
      .insert(schema.leads)
      .values(input)
      .returning({ id: schema.leads.id });
    return { ok: true as const, id: lead.id };
  }),

  /** Total de pedidos — usado como prova social no formulário. */
  count: base.handler(async () => {
    const rows = await db
      .select({ id: schema.leads.id })
      .from(schema.leads)
      .orderBy(desc(schema.leads.id))
      .limit(500);
    return { total: rows.length };
  }),
};
