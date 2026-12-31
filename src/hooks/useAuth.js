import { useContext, useDebugValue } from "react";
import { AuthContext } from "../context";

export function useAuth() {
  const context = useContext(AuthContext);
  useDebugValue(context?.auth.user ? "Logged in" : "Logged out");
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
