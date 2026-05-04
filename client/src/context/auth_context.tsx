import axios from "axios";
import { createContext, useEffect, useState } from "react";
import type { CompanyProfile, Profile, User } from "../types";
import type { LoginFormData } from "../Routes/Auth/login_page";
import Loader from "../components/loader";
import { useNavigate } from "react-router";
import type { RegisterFormData } from "@/components/auth/sign_up_tab";

type ExtraUser = {
  id: string;
  profileId: string | null;
  companyId: string | null;

  email: string;
  role: string;
  hasProfile: boolean;
};

type AuthContextType = {
  user: ExtraUser | null;
  setUser: React.Dispatch<React.SetStateAction<ExtraUser | null>>;
  isEmployer: boolean;
  signUp: (validData: RegisterFormData) => void;
  logIn: (validData: LoginFormData) => void;
  logOut: () => void;
};
export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<ExtraUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const isEmployer = user?.role === "EMPLOYER";

  const handleUserPropagation = (fetchedUser: ExtraUser) => {
    setUser(fetchedUser);
    console.log("should check if has profile:", fetchedUser);

    // if (user && !fetchedUser.hasProfile) {
    //   navigate(`/profile/${fetchedUser.id}`);
    //   console.log("no profile:", fetchedUser);
    // }

    // if (user && fetchedUser.hasProfile) {
    //   navigate(0);
    //   console.log("has profile:", fetchedUser);
    // }
  };

  // useEffect(() => {
  //   axios
  //     .get(`/auth/me`)
  //     .then((res) => {
  //       handleUserPropagation(res.data);
  //     })
  //     .catch(() => setUser(null))
  //     .finally(() => {
  //       setIsLoading(false);
  //     });
  // }, []);

  const signUp = async (validData: RegisterFormData) => {
    const { ...newUser } = validData;
    const res = await axios.post(`/auth/register`, newUser);
    handleUserPropagation(res.data);
  };

  const logIn = async (validData: LoginFormData) => {
    const res = await axios.post(`/auth/login`, validData);
    handleUserPropagation(res.data);
  };

  const logOut = async () => {
    await axios.post(`/auth/logout`);
    setUser(null);
  };

  if (isLoading) return <Loader />;

  return (
    <AuthContext.Provider
      value={{ user, setUser, isEmployer, signUp, logIn, logOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
