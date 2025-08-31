import { z } from "zod";

export const postPermissionEnum = z.enum(["public", "private", "deleted"]);

export type postPermissionEnumTypes = z.infer<typeof postPermissionEnum>;
