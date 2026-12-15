import { TransactionItem } from '../types';

export const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'txn-99241',
    merchant: 'CloudSoft Hosting',
    dateShort: 'Dec 12, 2026',
    dateFull: 'Dec 12, 2026, 14:22 UTC',
    status: 'Completed',
    amount: '-$18.50',
    icon: 'cloud',
    referenceId: 'TXN-PI-99241',
    paymentMethod: 'Virtual Card •••• 4829',
    fees: 'To be confirmed',
    description: 'Online cloud subscription (Demo)',
  },
  {
    id: 'txn-99218',
    merchant: 'Harbor Roasters',
    dateShort: 'Dec 10, 2026',
    dateFull: 'Dec 10, 2026, 09:15 UTC',
    status: 'Completed',
    amount: '-$6.40',
    icon: 'local_cafe',
    referenceId: 'TXN-PI-99218',
    paymentMethod: 'Virtual Card •••• 4829',
    fees: 'To be confirmed',
    description: 'Specialty coffee order (Demo)',
  },
  {
    id: 'txn-99184',
    merchant: 'Metro Transit Pass',
    dateShort: 'Dec 09, 2026',
    dateFull: 'Dec 09, 2026, 18:04 UTC',
    status: 'Pending',
    amount: '-$12.00',
    icon: 'schedule',
    referenceId: 'TXN-PI-99184',
    paymentMethod: 'Virtual Card •••• 4829',
    fees: 'To be confirmed',
    description: 'Commuter transit pass authorization (Demo)',
  },
  {
    id: 'txn-99102',
    merchant: 'Northstar Digital',
    dateShort: 'Dec 07, 2026',
    dateFull: 'Dec 07, 2026, 21:48 UTC',
    status: 'Declined',
    amount: '$49.00',
    icon: 'error',
    referenceId: 'TXN-PI-99102',
    paymentMethod: 'Virtual Card •••• 4829',
    fees: 'None',
    description: 'Software license attempt — declined (Demo)',
  },
];

export const FAQS = [
  {
    id: 'what-is-card',
    question: 'What is the Pi Network Virtual Card?',
    answer:
      'A proposed digital payment card experience integrated into the Pi Network app and connected to your Pi Wallet, pending confirmed issuer and regional support.',
  },
  {
    id: 'connect-wallet',
    question: 'How do I connect my Pi Wallet safely?',
    answer:
      'Use only the approved in-app wallet connection flow. Pi Network never asks for your 24-word passphrase or private keys.',
  },
  {
    id: 'reveal-freeze',
    question: 'How do I reveal or freeze my card?',
    answer:
      'From the Virtual Card Dashboard, tap Details (requires simulated reauthentication) or Freeze to temporarily restrict card usage.',
  },
  {
    id: 'pending-app',
    question: 'Why is my application pending?',
    answer:
      'Applications may remain pending while eligibility, identity verification, or issuer checks are in progress.',
  },
];
