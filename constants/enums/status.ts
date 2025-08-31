import { z } from "zod";

export const statusEnum = z.enum(["pending", "completed", "off schedule"]);

export type statusEnumTypes = z.infer<typeof statusEnum>;
