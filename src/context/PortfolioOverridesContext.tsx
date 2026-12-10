import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { portfolioData } from '../data/portfolioData';

export interface PortfolioOverrides {
  profileImage: string;
  projectImages: Record<string, string>;
  eventImages: Record<string, string>;
  beyondImages: Record<string, string>;
  email: string;
  whatsappNumber: string;
  linkedinUrl: string;
  cvUrl: string;
}

const STORAGE_KEY = 'saba_portfolio_overrides_v1';

const defaultOverrides: PortfolioOverrides = {
  profileImage: '',
  projectImages: {},
  eventImages: {},
  beyondImages: {},
  email: '',
  whatsappNumber: '',
  linkedinUrl: '',
  cvUrl: '',
};

interface PortfolioContextValue {
  overrides: PortfolioOverrides;
  updateOverrides: (patch: Partial<PortfolioOverrides>) => void;
  setProjectImage: (id: string, dataUrl: string) => void;
  setEventImage: (id: string, dataUrl: string) => void;
  setBeyondImage: (id: string, dataUrl: string) => void;
  resetOverrides: () => void;
  effectiveData: typeof portfolioData;
}

const PortfolioOverridesContext = createContext<PortfolioContextValue | null>(
  null,
);

export function PortfolioOverridesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [overrides, setOverrides] = useState<PortfolioOverrides>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultOverrides;
      return { ...defaultOverrides, ...JSON.parse(raw) };
    } catch {
      return defaultOverrides;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [overrides]);

  const updateOverrides = (patch: Partial<PortfolioOverrides>) => {
    setOverrides((prev) => ({ ...prev, ...patch }));
  };

  const setProjectImage = (id: string, dataUrl: string) => {
    setOverrides((prev) => ({
      ...prev,
      projectImages: { ...prev.projectImages, [id]: dataUrl },
    }));
  };

  const setEventImage = (id: string, dataUrl: string) => {
    setOverrides((prev) => ({
      ...prev,
      eventImages: { ...prev.eventImages, [id]: dataUrl },
    }));
  };

  const setBeyondImage = (id: string, dataUrl: string) => {
    setOverrides((prev) => ({
      ...prev,
      beyondImages: { ...prev.beyondImages, [id]: dataUrl },
    }));
  };

  const resetOverrides = () => {
    setOverrides(defaultOverrides);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const effectiveData = useMemo(() => {
    return {
      ...portfolioData,
      profile: {
        ...portfolioData.profile,
        profileImage:
          overrides.profileImage || portfolioData.profile.profileImage,
        cvUrl: overrides.cvUrl || portfolioData.profile.cvUrl,
      },
      portfolio: {
        ...portfolioData.portfolio,
        projects: portfolioData.portfolio.projects.map((p) => ({
          ...p,
          image: overrides.projectImages[p.id] || p.image,
        })),
      },
      events: {
        ...portfolioData.events,
        selectedEvents: portfolioData.events.selectedEvents.map((ev) => ({
          ...ev,
          image: overrides.eventImages[ev.id] || ev.image,
        })),
      },
      beyondWork: {
        ...portfolioData.beyondWork,
        items: portfolioData.beyondWork.items.map((item) => ({
          ...item,
          image: overrides.beyondImages[item.id] || item.image,
        })),
      },
      contact: {
        ...portfolioData.contact,
        email: overrides.email || portfolioData.contact.email,
        whatsappNumber:
          overrides.whatsappNumber || portfolioData.contact.whatsappNumber,
        linkedinUrl: overrides.linkedinUrl || portfolioData.contact.linkedinUrl,
      },
    };
  }, [overrides]);

  return (
    <PortfolioOverridesContext.Provider
      value={{
        overrides,
        updateOverrides,
        setProjectImage,
        setEventImage,
        setBeyondImage,
        resetOverrides,
        effectiveData,
      }}
    >
      {children}
    </PortfolioOverridesContext.Provider>
  );
}

export function usePortfolioData() {
  const ctx = useContext(PortfolioOverridesContext);
  if (!ctx) {
    return {
      overrides: defaultOverrides,
      updateOverrides: () => {},
      setProjectImage: () => {},
      setEventImage: () => {},
      setBeyondImage: () => {},
      resetOverrides: () => {},
      effectiveData: portfolioData,
    };
  }
  return ctx;
}
