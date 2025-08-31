import { z } from "zod";

export const projectWorkEnum = z.enum(["individual","group"]);

export type projectWorkEnumTypes = z.infer<typeof projectWorkEnum>;
