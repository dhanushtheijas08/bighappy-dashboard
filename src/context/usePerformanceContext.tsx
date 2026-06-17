/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { data, type PerformanceDataSet } from "../lib/conts";

const PERFORMANCE_DATA_DELAY_MS = 2_000;
const PERFORMANCE_DATA_ERROR_MESSAGE = "Failed to load performance data.";

type PerformanceDataContextValue = {
  performanceData: PerformanceDataSet | null;
  isLoading: boolean;
  error: string | null;
};

const PerformanceDataContext =
  createContext<PerformanceDataContextValue | null>(null);

const fetchPerformanceData = async (): Promise<PerformanceDataSet> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data.data);
    }, PERFORMANCE_DATA_DELAY_MS);
  });
};

type PerformanceContextProviderProps = {
  children: ReactNode;
};

export const PerformanceContextProvider = ({
  children,
}: PerformanceContextProviderProps) => {
  const [performanceData, setPerformanceData] =
    useState<PerformanceDataSet | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadPerformanceData = async () => {
      try {
        const response = await fetchPerformanceData();
        if (!isMounted) {
          return;
        }
        setPerformanceData(response);
      } catch {
        if (!isMounted) {
          return;
        }
        setError(PERFORMANCE_DATA_ERROR_MESSAGE);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadPerformanceData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <PerformanceDataContext.Provider value={{ performanceData, isLoading, error }}>
      {children}
    </PerformanceDataContext.Provider>
  );
};
export const usePerformanceContext = () => {
  const context = useContext(PerformanceDataContext);

  if (!context) {
    throw new Error(
      "usePerformanceContext must be used within a PerformanceDataProvider.",
    );
  }

  return context;
};
