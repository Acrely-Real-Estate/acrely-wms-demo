import React, { createContext, useContext, useState, useEffect } from 'react';

export type DemoStep = 
  | 'idle'
  | 'welcome'
  | 'receiving'
  | 'putaway'
  | 'inventory'
  | 'orders'
  | 'picking'
  | 'packing'
  | 'dispatch'
  | 'complete';

interface DemoContextType {
  isActive: boolean;
  currentStep: DemoStep;
  startDemo: () => void;
  endDemo: () => void;
  goToStep: (step: DemoStep) => void;
  nextStep: () => void;
  hasSeenWelcome: boolean;
  dismissWelcome: () => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState<DemoStep>('idle');
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('acrely_demo_seen');
    if (saved) {
      setHasSeenWelcome(true);
    }
  }, []);

  const dismissWelcome = () => {
    setHasSeenWelcome(true);
    localStorage.setItem('acrely_demo_seen', 'true');
  };

  const startDemo = () => {
    setIsActive(true);
    setCurrentStep('receiving');
    dismissWelcome();
  };

  const endDemo = () => {
    setIsActive(false);
    setCurrentStep('idle');
  };

  const goToStep = (step: DemoStep) => {
    setCurrentStep(step);
  };

  const nextStep = () => {
    const steps: DemoStep[] = ['receiving', 'putaway', 'inventory', 'orders', 'picking', 'packing', 'dispatch', 'complete'];
    const idx = steps.indexOf(currentStep);
    if (idx !== -1 && idx < steps.length - 1) {
      setCurrentStep(steps[idx + 1]);
    } else if (currentStep === 'complete') {
      endDemo();
    }
  };

  return (
    <DemoContext.Provider value={{ isActive, currentStep, startDemo, endDemo, goToStep, nextStep, hasSeenWelcome, dismissWelcome }}>
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
};
