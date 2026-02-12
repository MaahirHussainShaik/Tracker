import { createContext, useEffect, useState, type ReactNode, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import type { UserProfile } from "../Models/User";
import { loginAPI, registerAPI } from "../Services/AuthService";

type UserContextType = {
  user: UserProfile | null;
  token: string | null;
  registerUser: (email: string, username: string, password: string) => Promise<void>;
  loginUser: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isLoggedIn: () => boolean;
};

type Props = { children: ReactNode };

const UserContext = createContext<UserContextType>({} as UserContextType);

export const UserProvider = ({ children }: Props) => {
  const navigate = useNavigate();
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser) as UserProfile);
      setToken(storedToken);
      axios.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
    }

    setIsReady(true);
  }, []);

  const registerUser = async (email: string, username: string, password: string) => {
    try {
      const res = await registerAPI(email, username, password);
      if (!res) return;

      const newToken = res.data.token;
      const userObj: UserProfile = { userName: res.data.userName, email: res.data.email };

      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(userObj));

      setToken(newToken);
      setUser(userObj);

      axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;

      toast.success("Login Success!");
      navigate("/search");
    } catch {
      toast.warning("Server error occurred");
    }
  };

  const loginUser = async (username: string, password: string) => {
    try {
      const res = await loginAPI(username, password);
      if (!res) return;

      const newToken = res.data.token;
      const userObj: UserProfile = { userName: res.data.userName, email: res.data.email };

      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(userObj));

      setToken(newToken);
      setUser(userObj);

      axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;

      toast.success("Login Success!");
      navigate("/search");
    } catch {
      toast.warning("Server error occurred");
    }
  };

  const isLoggedIn = () => !!user;

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setToken(null);

    delete axios.defaults.headers.common["Authorization"];

    navigate("/");
  };

  return (
    <UserContext.Provider value={{ loginUser, user, token, logout, isLoggedIn, registerUser }}>
      {isReady ? children : null}
    </UserContext.Provider>
  );
};

export const useAuth = () => useContext(UserContext);
