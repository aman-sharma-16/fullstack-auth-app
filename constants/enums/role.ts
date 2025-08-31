import { z } from "zod";

export const roleEnum = z.enum(["user", "admin"]);

export type roleEnumTypes = z.infer<typeof roleEnum>;
