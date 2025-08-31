import { comment_schema_db } from "../schemas/commentsSchema";
import { post_schema_db } from "../schemas/postsSchema";
import { product_purchase_schema_db } from "../schemas/productPurchaseSchema";
import { user_schema_db } from "../schemas/userSchema";
import { model, models } from "mongoose";

const USER_model = models.USER || model("USER", user_schema_db);

const POST_model = models.POST || model("POST", post_schema_db);

const COMMENT_model = models.COMMENT || model("COMMENT", comment_schema_db);

const PRODUCT_PURCHASE_model =
  models.PURCHASE || model("PURCHASE", product_purchase_schema_db);

export { USER_model, POST_model, PRODUCT_PURCHASE_model, COMMENT_model };
