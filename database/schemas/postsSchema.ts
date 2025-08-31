import { postPermissionEnumTypes } from "@/constants/enums/postPermissions";
import { postConst } from "@/constants/appValues/postSchemaConstants";
import { Schema, Document } from "mongoose";
import { statusEnumTypes } from "@/constants/enums/status";

export type METADATA = {
  title: string;
  subTitle: string;
  description: string;
  status: statusEnumTypes;
  category: string;
};

export type CONTENT = {
  imgURL?: string;
  videoURL?: string;
  textContent?: string;
};

export interface POST_SCHEMA extends Document {
  ownerId: Schema.Types.ObjectId;
  projectName: string;
  permission: postPermissionEnumTypes;
  metaData: METADATA;
  content: CONTENT;
  likes: number;
}

export const post_schema_db: Schema<POST_SCHEMA> = new Schema(
  {
    ownerId: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    projectName: {
      type: String,
      maxlength: postConst.projectNameMaxLength,
      minlength: postConst.projectNameMinLength,
      required: true,
      trim: true,
    },
    permission: {
      type: String,
      required: true,
      default: "public",
      trim: true,
    },
    metaData: {
      type: {
        title: {
          type: String,
          maxlength: postConst.metaDataTitleMaxLength,
          minlength: postConst.metaDataTitleMinLength,
          required: true,
          trim: true,
        },
        subTitle: {
          type: String,
          maxlength: postConst.metaDataSubTitleMaxLength,
          trim: true,
        },
        description: {
          type: String,
          maxlength: postConst.metaDataDescriptioMaxLength,
          trim: true,
        },
        status: {
          type: String,
          required: true,
          trim: true,
        },
        category: {
          type: String,
          required: true,
          trim: true,
          minlength: postConst.metaDataCategoryMinLength,
          maxlength: postConst.metaDataCategoryMaxLength,
        },
      },
      required: true,
      trim: true,
    },
    content: {
      type: {
        imgURL: String,
        videoURL: String,
        textContent: {
          type: String,
          maxlength: postConst.commentMessageMaxLength,
          trim: true,
        },
      },
      required: true,
      trim: true,
    },
    likes: {
      type: Number,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);
