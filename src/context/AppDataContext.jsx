
import { createContext, useContext, useEffect, useState } from "react";
import { initialData } from "../data/initialData";

const AppDataContext = createContext(null);

const STORAGE_KEY = "transitos_app_data";

function loadInitialData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      return {
        ...initialData,
        ...JSON.parse(savedData)
      };
    }
  } catch (error) {
    console.error("Unable to load TransitOS data:", error);
  }

  return initialData;
}

export function AppDataProvider({ children }) {
  const [data, setData] = useState(loadInitialData);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  return (
    <AppDataContext.Provider value={{ data, setData }}>
      {children}
    </AppDataContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppData() {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }

  return context;
}
