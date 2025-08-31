import { stageEnum } from "@/constants/enums/stage";
import { tierEnum } from "@/constants/enums/tier";
import {z} from "zod"

export const isPaidSchema = z.object({
    paid: z.boolean(),
    tier: tierEnum,
    stage: stageEnum,
    id: z.string(),
  });