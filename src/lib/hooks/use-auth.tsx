import { createContext, useContext, useEffect, useState } from "react";
import instance from "../axios";

export type User = {
  accessToken: string;
  refreshToken: string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  password: string;
  lastName: string;
  gender: string;
  image: string;
};

export type RegisterUser = Omit<
  User,
  "accessToken" | "refreshToken" | "id" | "image" | "gender"
>;

type AuthContextType = {
  user: User | null;
  login: (user: { username: string; password: string }) => void;
  register: (user: RegisterUser) => void;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);
const AUTH_KEY = "LOGGED_IN_USER";
const AUTH_USERS = "USERS";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loggedInUser, setLoggedInUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem(AUTH_KEY);
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Failed to parse user from local storage", error);
      return null;
    }
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    try {
      const storedUsers = localStorage.getItem(AUTH_USERS);
      return storedUsers ? JSON.parse(storedUsers) : [];
    } catch (error) {
      console.error("Failed to parse users from local storage", error);
      return [];
    }
  });

  useEffect(() => {
    if (loggedInUser) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(loggedInUser));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [loggedInUser]);

  const login = async (user: { username: string; password: string }) => {
    const response = await instance.post("/auth/login", user);
    setLoggedInUser(response.data);
  };

  const register = (user: RegisterUser) => {
    const existingUsername = allUsers.find((u) => u.username === user.username);
    const existingEmail = allUsers.find((u) => u.email === user.email);
    if (existingUsername) {
      throw new Error("Username already exists");
    }
    if (existingEmail) {
      throw new Error("Email already exists");
    }
    const data = {
      ...user,
      id: allUsers.length + 1,
      accessToken: "",
      refreshToken: "",
      image: "",
      gender: "",
    };
    setAllUsers((prev) => [...prev, data]);
    setLoggedInUser(data);
  };

  const logout = () => {
    setLoggedInUser(null);
  };
  return (
    <AuthContext.Provider
      value={{
        user: loggedInUser,
        login,
        logout,
        isAuthenticated: !!loggedInUser,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("auth must be used within a provider");
  }
  return context;
};
