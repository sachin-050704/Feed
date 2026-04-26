import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [msg, setMsg] = useState("");

  return (
    <AppContext.Provider value={{ msg, setMsg }}>
      {children}
    </AppContext.Provider>
  );
};