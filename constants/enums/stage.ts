import { z } from "zod";

export const stageEnum = z.enum(["aplha", "sigma", "gamma"]);

export type stageEnumTypes = z.infer<typeof stageEnum>;
