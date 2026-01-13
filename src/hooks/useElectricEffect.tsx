import { createContext, useContext, useState, ReactNode } from 'react';

interface ElectricEffectContextType {
  isElectricEnabled: boolean;
  toggleElectricEffect: () => void;
}

const ElectricEffectContext = createContext<ElectricEffectContextType | undefined>(undefined);

export function ElectricEffectProvider({ children }: { children: ReactNode }) {
  const [isElectricEnabled, setIsElectricEnabled] = useState(true);

  const toggleElectricEffect = () => {
    setIsElectricEnabled(prev => !prev);
  };

  return (
    <ElectricEffectContext.Provider value={{ isElectricEnabled, toggleElectricEffect }}>
      {children}
    </ElectricEffectContext.Provider>
  );
}

export function useElectricEffect() {
  const context = useContext(ElectricEffectContext);
  if (context === undefined) {
    throw new Error('useElectricEffect must be used within an ElectricEffectProvider');
  }
  return context;
}
