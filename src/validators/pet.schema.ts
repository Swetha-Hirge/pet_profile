import { z } from "zod";
import { Species } from "@prisma/client";

export const petListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(5),
  order: z.enum(["asc", "desc"]).default("desc"),
});

export const speciesQuerySchema = z.object({
  species: z.enum(Species),
});


export const idQuerySchema = z.object({
  id: z.coerce.number().int().positive(),
});