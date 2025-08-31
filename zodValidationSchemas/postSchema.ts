import { postPermissionEnum } from "@/constants/enums/postPermissions";
import { postConst } from "@/constants/appValues/postSchemaConstants";
import { z } from "zod";
import { statusEnum } from "@/constants/enums/status";
import { postCommentSchema } from "./commentSchema";

export const projectNameSchema = z
  .string()
  .min(
    postConst.projectNameMinLength,
    `The input must be atleast ${postConst.projectNameMinLength} characters long`
  )
  .max(
    postConst.projectNameMaxLength,
    `The input cannot be greater than ${postConst.projectNameMaxLength}`
  );
export const titleSchema = z
  .string()
  .min(
    postConst.metaDataTitleMinLength,
    `The input must be atleast ${postConst.metaDataTitleMinLength} characters long`
  )
  .max(
    postConst.metaDataTitleMaxLength,
    `The input cannot be greater than ${postConst.metaDataTitleMaxLength}`
  );
export const subTitleSchema = z
  .string()
  .max(
    postConst.metaDataSubTitleMaxLength,
    `The input cannot be greater than ${postConst.metaDataSubTitleMaxLength}`
  )
  .optional();

export const postMetaDataSchema = z.object({
  projectName: projectNameSchema,
  title: titleSchema, // At fronted this value is referred as project name
  subTitle: subTitleSchema,
  description: z
    .string()
    .max(
      postConst.metaDataDescriptioMaxLength,
      `The input must be atleast ${postConst.metaDataDescriptioMaxLength} characters long`
    )
    .optional(),
  status: statusEnum,
  category: z
    .string()
    .min(
      postConst.metaDataCategoryMinLength,
      `Category length must contain atleast ${postConst.metaDataCategoryMinLength} characters `
    )
    .max(
      postConst.metaDataCategoryMaxLength,
      `Category length can be atmost ${postConst.metaDataCategoryMaxLength} characters long`
    ),
});

export const postContentSchema = z.object({
  imgURL: z.string().optional(),
  videoURL: z.string().optional(),
  textContent: z.string().max(postConst.contentTextContentMaxLength),
});

export const postSchema = z.object({
  ownerId: z.string(),
  permission: postPermissionEnum,
  metaData: postMetaDataSchema,
  content: postContentSchema,
  comments: z.array(postCommentSchema),
  likes: z.number(),
  updated: z.date().optional(),
});
