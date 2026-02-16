import React, { createContext, useState } from "react";

type NameContextType = {
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
};

export const NameContext = createContext<NameContextType | null>(null);

export const NameProvider = ({ children }: { children: React.ReactNode }) => {
  const [name, setName] = useState("gaurav");

  return (
    <NameContext.Provider value={{ name, setName }}>
      {children}
    </NameContext.Provider>
  );
};
