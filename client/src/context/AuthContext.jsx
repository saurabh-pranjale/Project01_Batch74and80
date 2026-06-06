import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import API from "../api/axios";

const AuthContext =
  createContext();

export const AuthProvider = ({
  children
}) => {

  const [user, setUser] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);

  const getCurrentUser =
    async () => {

      try {

        const res =
          await API.get(
            "/auth/me"
          );

        setUser(
          res.data
        );

      } catch {

        setUser(null);
      }

      setLoading(false);
    };

  useEffect(() => {

    getCurrentUser();

  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        getCurrentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth =
  () =>
    useContext(
      AuthContext
    );