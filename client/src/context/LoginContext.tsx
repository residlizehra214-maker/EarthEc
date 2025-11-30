import { createContext, useContext, useState } from "react";

interface LoginContextType {
  isLoginOpen: boolean;
  setIsLoginOpen: (open: boolean) => void;
}

const LoginContext = createContext<LoginContextType | undefined>(undefined);

export function LoginProvider({ children }: { children: React.ReactNode }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <LoginContext.Provider value={{ isLoginOpen, setIsLoginOpen }}>
      {children}
    </LoginContext.Provider>
  );
}

export function useLogin() {
  const context = useContext(LoginContext);
  if (!context) {
    throw new Error("useLogin must be used within LoginProvider");
  }
  return context;
}
