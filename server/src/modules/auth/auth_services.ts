import { RequestError } from "@/shared/utils/error_handler.ts";
import { createUser, getUserByEmail } from "./auth_model.ts";
import bcrypt from "bcrypt";
import { generateToken } from "@/shared/utils/jwt.utils.ts";
import type { CreateUserDTO, LoginDTO } from "@/shared/types/user.types.ts";

export const registerService = async ({
  email,
  password,
  asEmployer,
}: {
  email: string;
  password: string;
  asEmployer: boolean;
}) => {
  const existingUser = await getUserByEmail(email);

  if (existingUser) {
    throw new RequestError("User already recordExists", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const newUser: CreateUserDTO = {
    email,
    passwordHash,
    hasProfile: false,
    role: asEmployer ? "EMPLOYER" : "SEEKER",
  };

  const createdUser = await createUser(newUser);
  if (createdUser) {
    const token = generateToken({
      userId: createdUser.id,
      role: createdUser.role,
      profileId: undefined,
      companyId: undefined,
    });
    return {
      token,
      user: {
        id: createdUser.id,
        email: createdUser.email,
        role: createdUser.role,
        profileId: undefined,
        companyId: undefined,
      },
    };
  }

  throw new RequestError("Failed to create user. Try again later.", 417);
};

export const loginService = async ({ email, password }: LoginDTO) => {
  const user = await getUserByEmail(email);

  if (!user) {
    throw new RequestError("Invalid credentials", 401);
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);

  if (!isMatch) {
    throw new RequestError("Invalid credentials", 401);
  }

  const token = generateToken({
    userId: user.id,
    role: user.id,
    profileId: user.profile?.id,
    companyId: user.company?.id,
  });
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      hasProfile: user.hasProfile,
      profileId: user.profile?.id,
      companyId: user.company?.id,
    },
  };
};
