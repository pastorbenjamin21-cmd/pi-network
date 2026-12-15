export type ScreenId =
  | 'home'
  | 'overview'
  | 'how-it-works'
  | 'eligibility'
  | 'wallet'
  | 'terms'
  | 'application'
  | 'status'
  | 'dashboard'
  | 'card-details'
  | 'transactions'
  | 'transaction-details'
  | 'support';

export type EligibilityState =
  | 'eligible'
  | 'incomplete'
  | 'region'
  | 'ineligible'
  | 'loading'
  | 'failed'
  | 'unavailable';

export type WalletConnectionState =
  | 'idle'
  | 'connecting'
  | 'connected'
  | 'failed'
  | 'cancelled'
  | 'disconnected'
  | 'expired';

export type ApplicationStatusState =
  | 'approved'
  | 'pending'
  | 'submitted'
  | 'additional'
  | 'declined'
  | 'cancelled'
  | 'unavailable';

export type CardState =
  | 'active'
  | 'frozen'
  | 'pending'
  | 'expired'
  | 'unavailable';

export type TransactionStatus = 'Completed' | 'Pending' | 'Declined';

export interface TransactionItem {
  id: string;
  merchant: string;
  dateShort: string;
  dateFull: string;
  status: TransactionStatus;
  amount: string;
  isPositive?: boolean;
  icon: string;
  referenceId: string;
  paymentMethod: string;
  fees: string;
  description: string;
}

export interface ApplicationFormData {
  fullName: string;
  email: string;
  region: string;
}
