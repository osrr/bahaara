import type { JobApplication } from "@prisma/client";
import { applicationsModel } from "./applications_model.ts";
import { RequestError } from "@/shared/utils/error_handler.ts";
import { profileModel } from "../profile/profile_model.ts";
import { notificationServices } from "../notifications/notification_services.ts";
import { companiesServices } from "../companies/companies_services.ts";
import { profileServices } from "../profile/profile_services.ts";
import { jobsModel } from "../jobs/jobs_model.ts";
import { documentsModel } from "../profile/documents/documents_model.ts";
import { busNotificationEmit } from "@/shared/lib/events.ts";

export const applicationsServices = {
  apply: async (
    user: Express.Request["user"],
    {
      jobId,
      profileId,
      data,
    }: {
      jobId: string;
      profileId: string;
      data: JobApplication;
    },
  ) => {
    if (user?.profileId !== profileId)
      throw new RequestError(
        "Profile id doesn't match logged in user profile id",
        403,
      );

    const application = await applicationsModel.apply(jobId, profileId, data);

    // (async () => {
    //   try {
    //     const company = await companiesServices.getById(application.companyId);

    //     await notificationServices.createAndNotify({
    //       senderId: user.userId,
    //       recipientId: company.userId,
    //       message: `applied for your job`,
    //     });
    //   } catch (err) {
    //     console.log("Background notification error:", err);
    //   }
    // })();
    busNotificationEmit(
      "APPLICATION_NEW",
      user.userId,
      application.company.userId,
    );

    return application;
  },

  getProfileAppliedJobs: async (
    profileId: string,
    user: Express.Request["user"],
  ) => {
    const profile = await profileModel.findById(profileId);

    if (!profile) throw new RequestError("Profile does not exist", 404);

    const isOwner = user?.userId === profile.userId;

    // console.log("profile_applications_user: ", user);
    // console.log(
    //   `\n--------------------------------\n${}: user: ${user}\n--------------------------------\n`,
    // );
    const { data, total } = await applicationsModel.findMany({
      where: { profileId },
      include: { job: true },
    });

    const response = {
      data: isOwner ? data : [],
      meta: {
        isOwner,
        total,
      },
    };

    return response;
  },

  getApplicants: async (
    user: Express.Request["user"],
    jobId: string,
    { page }: { page: number },
  ) => {
    const limit = 10;
    const skip = (page - 1) * limit;

    const job = await jobsModel.findById(jobId);

    // if(data.length < 0) {
    //   throw new RequestError("")
    // }

    const isOwner = user?.companyId === job?.companyId;

    if (!user || !isOwner) {
      throw new RequestError("Unauthorized", 403);
    }

    const { data, total } = await applicationsModel.findMany({
      where: { jobId },
      include: { profile: true },
      take: limit,
      skip,
    });

    return {
      data,
      meta: {
        total,
        page,
        limit,
        isOwner,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  getById: async (user: Express.Request["user"], id: string) => {
    const application = await applicationsModel.findById(id, {
      include: {
        profile: {
          include: {
            certificates: true,
            experience: true,
            education: true,
            skills: {
              include: {
                skill: true,
              },
            },
            languages: {
              include: {
                language: true,
              },
            },

            user: {
              select: {
                id: true,
              },
            },
          },
        },
      },
    });
    const { data: profileDocuments } = await documentsModel.findAllByProfileId(
      application?.profileId!,
    );

    const isOwner = user?.companyId === application?.companyId;

    if (!user || !isOwner) {
      throw new RequestError("Unauthorized", 403);
    }

    if (application?.status === "PENDING") {
      applicationsModel.update({
        where: { id },
        data: {
          status: "REVIEWING",
        },
      });

      busNotificationEmit(
        "APPLICATION_VIEW",
        user.userId,
        application.profileId,
      );
      // (async () => {
      //   try {
      //     const profile = await profileServices.getById(
      //       application?.profileId!,
      //     );
      //     await notificationServices.createAndNotify({
      //       senderId: user.userId,
      //       recipientId: profile.userId,
      //       message: "Viewed your application",
      //     });
      //   } catch (err) {
      //     console.log("View application notification error:", err);
      //   }
      // })();
    }

    return {
      data: {
        application,
        profileDocuments,
      },
      meta: {
        isOwner,
      },
    };
  },
};
