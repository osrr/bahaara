import type { Req, Res } from "@/shared/types/express.js";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { storageServices } from "./storage_services.ts";

export const storageController = {
  getAvatarUrl: asyncHandler(async (req: Req, res: Res) => {
    const { fileName } = req.body;
    const user = req.user;

    if (!fileName) throw new RequestError("File name is required", 400);

    const result = await storageServices.getAvatarUploadUrl(
      user?.userId!,
      fileName,
    );
    return res.status(200).json(result);
  }),

  getPresignedUrl: asyncHandler(async (req: Req, res: Res) => {
    const { fileName } = req.body;
    const user = req.user;

    if (!fileName) throw new RequestError("File name is required", 400);

    const result = await storageServices.getUploadUrl(user?.userId!, fileName);
    return res.status(200).json(result);
  }),

  getSignedUrl: asyncHandler(async (req: Req, res: Res) => {
    const { key, download } = req.query;
    const url = await storageServices.getSignedUrl(
      key as string,
      download === "true",
    );
    return res.status(200).json({ url });
  }),

  delete: asyncHandler(async (req: Req, res: Res) => {
    const { bucket, key } = req.query;
    const user = req.user;

    console.log("Debug delete:", { bucket, key, userId: user?.userId });

    if (!bucket || !key)
      throw new RequestError(
        "bucket or key are empty, this cannot happen!",
        400,
      );

    if (!key?.toString().startsWith(`${user?.userId}/`))
      throw new RequestError("Unauthorized", 403);

    const response = await storageServices.delete(
      bucket as string,
      key as string,
    );

    return res.status(200).json(response);
  }),
};
