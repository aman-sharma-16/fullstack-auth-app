import { z } from "zod";

export const tierEnum = z.enum([
  "freemium",
  "individual",
  "bussiness",
  "enterprise",
]);

export type tierEnumTypes = z.infer<typeof tierEnum>;
