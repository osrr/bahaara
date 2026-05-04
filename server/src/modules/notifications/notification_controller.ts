import type { Req, Res } from "@/shared/types/express.js";
import { asyncHandler } from "@/shared/utils/async_handler.ts";
import { notificationServices } from "./notification_services.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";

export const notificationController = {
  getForUser: asyncHandler(async (req: Req, res: Res) => {
    const user = req.user;

    if (!user) throw new RequestError("Unauthorized", 403);

    const response = await notificationServices.getForUser(user?.userId);

    return res.status(200).json(response);
  }),

  markReadMany: asyncHandler(async (req: Req, res: Res) => {
    const user = req.user;

    if (!user) throw new RequestError("Unauthorized", 403);

    await notificationServices.markReadMany(user.userId);

    return res.status(200).json({ success: true });
  }),
};
