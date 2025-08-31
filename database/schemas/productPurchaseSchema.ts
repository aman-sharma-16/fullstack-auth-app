import { stageEnumTypes } from "@/constants/enums/stage";
import { tierEnumTypes } from "@/constants/enums/tier";
import { Schema, Document } from "mongoose";

interface PRODUCT_PURCHASE_SCHEMA extends Document {
  ownerId: Schema.Types.ObjectId;
  paid: boolean;
  tier: tierEnumTypes;
  stage: stageEnumTypes; // services decrease in the same order, with gamma being minimilistic and alpha being the most resoure rich service
}

export const product_purchase_schema_db: Schema<PRODUCT_PURCHASE_SCHEMA> = new Schema({
  ownerId: {
    type: String,
    required: true,
    trim: true,
  },
  paid: {
    type: Boolean,
    required: true,
    default: false,
  },
  tier: {
    type: String,
    required: true,
    trim: true,
    default: "freemium",
  },
  stage: {
    type: String,
    required: true,
    trim: true,
    default: "gamma",
  },
});
