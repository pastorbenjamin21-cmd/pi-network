import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ApplicationFormData,
  ApplicationStatusState,
  CardState,
  EligibilityState,
  ScreenId,
  TransactionItem,
  WalletConnectionState,
} from '../types';
import { INITIAL_TRANSACTIONS } from '../data/mockData';

interface AppContextValue {
  currentScreen: ScreenId;
  navigate: (screen: ScreenId, options?: { transactionId?: string; supportTab?: 'faq' | 'states'; reportTopic?: string }) => void;
  eligibilityState: EligibilityState;
  setEligibilityState: (state: EligibilityState) => void;
  walletState: WalletConnectionState;
  setWalletState: (state: WalletConnectionState) => void;
  termsAccepted: boolean;
  setTermsAccepted: (v: boolean) => void;
  privacyAccepted: boolean;
  setPrivacyAccepted: (v: boolean) => void;
  applicationData: ApplicationFormData;
  setApplicationData: (data: ApplicationFormData) => void;
  applicationStatus: ApplicationStatusState;
  setApplicationStatus: (state: ApplicationStatusState) => void;
  applicationSubmittedDate: string;
  submitApplication: () => void;
  cardState: CardState;
  setCardState: (state: CardState) => void;
  cardBalance: number;
  transactions: TransactionItem[];
  selectedTransaction: TransactionItem;
  setSelectedTransactionId: (id: string) => void;
  supportTab: 'faq' | 'states';
  setSupportTab: (tab: 'faq' | 'states') => void;
  initialReportTopic: string;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = 'pi_virtual_card_prototype_v1';

interface StoredState {
  walletState: WalletConnectionState;
  termsAccepted: boolean;
  privacyAccepted: boolean;
  applicationData: ApplicationFormData;
  applicationStatus: ApplicationStatusState;
  cardState: CardState;
}

function loadStoredState(): Partial<StoredState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<StoredState>;
  } catch {
    return {};
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const stored = loadStoredState();

  const [currentScreen, setCurrentScreen] = useState<ScreenId>('home');
  const [eligibilityState, setEligibilityState] = useState<EligibilityState>('eligible');
  const [walletState, setWalletState] = useState<WalletConnectionState>(stored.walletState || 'idle');
  const [termsAccepted, setTermsAccepted] = useState<boolean>(stored.termsAccepted ?? false);
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(stored.privacyAccepted ?? false);
  const [applicationData, setApplicationData] = useState<ApplicationFormData>(
    stored.applicationData || {
      fullName: 'Alexander Chen',
      email: 'a.chen.demo@pioneer.example',
      region: 'Singapore (Demo)',
    }
  );
  const [applicationStatus, setApplicationStatus] = useState<ApplicationStatusState>(
    stored.applicationStatus || 'approved'
  );
  const [applicationSubmittedDate, setApplicationSubmittedDate] = useState<string>('Dec 14, 2026');
  const [cardState, setCardState] = useState<CardState>(stored.cardState || 'active');
  const [cardBalance] = useState<number>(240.0);
  const [transactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
  const [selectedTransactionId, setSelectedTransactionId] = useState<string>(INITIAL_TRANSACTIONS[0].id);
  const [supportTab, setSupportTab] = useState<'faq' | 'states'>('faq');
  const [initialReportTopic, setInitialReportTopic] = useState<string>('Transaction issue');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: StoredState = {
        walletState,
        termsAccepted,
        privacyAccepted,
        applicationData,
        applicationStatus,
        cardState,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [walletState, termsAccepted, privacyAccepted, applicationData, applicationStatus, cardState]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback(
    (
      screen: ScreenId,
      options?: { transactionId?: string; supportTab?: 'faq' | 'states'; reportTopic?: string }
    ) => {
      if (options?.transactionId) {
        setSelectedTransactionId(options.transactionId);
      }
      if (options?.supportTab) {
        setSupportTab(options.supportTab);
      }
      if (options?.reportTopic) {
        setInitialReportTopic(options.reportTopic);
      }
      setCurrentScreen(screen);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    []
  );

  const submitApplication = useCallback(() => {
    setApplicationStatus('approved');
    setApplicationSubmittedDate('Dec 14, 2026');
    navigate('status');
  }, [navigate]);

  const selectedTransaction =
    transactions.find((t) => t.id === selectedTransactionId) || transactions[0];

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        navigate,
        eligibilityState,
        setEligibilityState,
        walletState,
        setWalletState,
        termsAccepted,
        setTermsAccepted,
        privacyAccepted,
        setPrivacyAccepted,
        applicationData,
        setApplicationData,
        applicationStatus,
        setApplicationStatus,
        applicationSubmittedDate,
        submitApplication,
        cardState,
        setCardState,
        cardBalance,
        transactions,
        selectedTransaction,
        setSelectedTransactionId,
        supportTab,
        setSupportTab,
        initialReportTopic,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
