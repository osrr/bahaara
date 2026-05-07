import express from "express";
import { loginService, registerService } from "./auth_services.ts";
import { getUserById } from "./auth_model.ts";
import {
  RequestError,
  respondWithError,
} from "../../shared/utils/error_handler.ts";
import config from "../../shared/config/config.ts";

export const registerController = async (
  req: express.Request,
  res: express.Response,
) => {
  const { email, password, consent, asEmployer } = req.body;

  if (email === "" || password === "") {
    return res
      .status(400)
      .json({ message: "One or more fields are missing a value" });
  }

  if (!consent) {
    return res
      .status(403)
      .json({ message: "Cannot create an account without consent" });
  }

  try {
    const { token, user } = await registerService({
      email,
      password,
      asEmployer,
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: config.nodeEnv === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const extraUser = await getUserById(user.id);

    if (!extraUser) throw new RequestError("User session not found", 404);

    let targetUrl: string | number = "";
    if (extraUser.role === "SEEKER") {
      targetUrl = "/profile/create";
    } else if (extraUser.role === "EMPLOYER") {
      targetUrl = "/companies/create";
    } else {
      targetUrl = 0;
    }

    const sessionUser = {
      id: extraUser.id,
      email: extraUser.email,
      role: extraUser.role,
      // hasProfile: extraUser.hasProfile,
      profileId: extraUser.profile?.id || null,
      companyId: extraUser.company?.id || null,
    };

    return res.status(201).json({
      user: sessionUser,
      target: targetUrl,
      isEmployer: extraUser.role === "EMPLOYER",
      profileId: extraUser.profile?.id || null,
      companyId: extraUser.profile?.id || null,
    });

    // return res.status(201).json({ user });
  } catch (err) {
    respondWithError(res, err);
  }
};

export const loginController = async (
  req: express.Request,
  res: express.Response,
) => {
  const { email, password } = req.body;

  if (email === "" || password === "") {
    throw new RequestError("Bad credentials", 409);
  }

  try {
    const { token, user } = await loginService({ email, password });
    res.cookie("token", token, {
      httpOnly: true,
      secure: config.nodeEnv === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const extraUser = await getUserById(user.id);

    if (!extraUser) throw new RequestError("User session not found", 404);

    let targetUrl: string | number = "";

    if (!extraUser.hasProfile) {
      if (extraUser.role === "SEEKER") {
        targetUrl = "/profile/create";
      } else if (extraUser.role === "EMPLOYER") {
        targetUrl = "/companies/create";
      }
    } else {
      targetUrl = 0;
    }

    const sessionUser = {
      id: extraUser.id,
      email: extraUser.email,
      role: extraUser.role,
      // hasProfile: extraUser.hasProfile,
      profileId: extraUser.profile?.id,
      companyId: extraUser.company?.id,
    };

    return res.status(201).json({
      user: sessionUser,
      target: targetUrl,
      isEmployer: extraUser.role === "EMPLOYER",
    });

    // return res.status(201).json({ user });
  } catch (err) {
    respondWithError(res, err);
  }
};

export const logoutController = async (
  req: express.Request,
  res: express.Response,
) => {
  res.clearCookie("token");
  return res.status(200).json({ message: "Logged out successfully" });
};

export const meController = async (
  req: express.Request,
  res: express.Response,
) => {
  //   return res.status(200).json({ message: "Hello me!" });
  console.log("me controller req.user: ", req.user);
  try {
    const user = await getUserById(req.user?.userId!);

    if (!user) throw new RequestError("User session not found", 404);

    let targetUrl: string | number = 0;

    if (!user.hasProfile) {
      targetUrl =
        user.role === "SEEKER" ? "/profile/create" : "/company/create";
    }

    const sessionUser = {
      id: user.id,
      profileId: user.profile?.id || null,
      companyId: user.company?.id || null,

      email: user.email,
      role: user.role,
    };

    return res.status(200).json({
      user: sessionUser,
      target: targetUrl,
      isEmployer: user.role === "EMPLOYER",
    });
  } catch (err) {
    console.log("Me Controller Error: ", err);
    respondWithError(res, err);
  }
};
