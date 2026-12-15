import React from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';

export const TransactionDetailsScreen: React.FC = () => {
  const { navigate, selectedTransaction: tx } = useApp();

  const statusBadge =
    tx.status === 'Completed'
      ? {
          cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container font-label',
          icon: 'check_circle',
        }
      : tx.status === 'Pending'
        ? {
            cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-warning-container text-light-on-warning-container font-label',
            icon: 'schedule',
          }
        : {
            cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-error-container text-light-on-error-container font-label',
            icon: 'error',
          };

  const heroIconWrap =
    tx.status === 'Pending'
      ? 'bg-light-warning-container text-light-on-warning-container'
      : tx.status === 'Declined'
        ? 'bg-light-error-container text-light-on-error-container'
        : 'bg-light-surface-container text-light-primary';

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('transactions')}
          aria-label="Back to Transactions"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">Transaction Details</h1>
      </div>
      <span className="font-label text-label-md text-pi-gold whitespace-nowrap">Mock Record</span>
    </header>
  );

  return (
    <AppShell header={header}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left Column: Amount & Merchant Hero + Actions */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col items-center text-center gap-2.5">
            <span className={`w-12 h-12 rounded-md flex items-center justify-center ${heroIconWrap}`}>
              <MaterialIcon name={tx.icon} className="text-[26px]" />
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">{tx.merchant}</h2>
            <p className="font-headline text-display-lg-mobile text-light-on-surface tabular-nums">
              {tx.amount}
            </p>
            <span role="status" className={statusBadge.cls}>
              <MaterialIcon name={statusBadge.icon} className="text-[16px]" />
              <span className="text-label-md">{tx.status}</span>
            </span>
          </section>

          <div className="hidden md:flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => navigate('support', { supportTab: 'faq', reportTopic: 'Transaction issue' })}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
            >
              <MaterialIcon name="flag" className="text-[18px]" />
              <span className="text-label-lg">Report a Problem</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('transactions')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
            >
              <span className="text-label-lg">Back to Transaction History</span>
            </button>
          </div>
        </div>

        {/* Right Column: Metadata */}
        <section className="md:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 md:p-5 divide-y divide-light-outline-variant/60 text-body-sm">
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-light-on-surface-variant">Date &amp; Time</span>
            <span className="font-label text-label-md text-light-on-surface text-right">
              {tx.dateFull}
            </span>
          </div>
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-light-on-surface-variant">Reference ID</span>
            <span className="font-mono text-mono-sm text-light-on-surface">{tx.referenceId}</span>
          </div>
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-light-on-surface-variant">Payment Method</span>
            <span className="font-label text-label-md text-light-on-surface">
              {tx.paymentMethod}
            </span>
          </div>
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-light-on-surface-variant">Applicable Fees</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{tx.fees}</span>
          </div>
          <div className="py-2.5 flex justify-between gap-2">
            <span className="text-light-on-surface-variant">Description</span>
            <span className="font-body text-body-sm text-light-on-surface text-right">
              {tx.description}
            </span>
          </div>
        </section>

        {/* Mobile Actions */}
        <div className="flex md:hidden flex-col gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => navigate('support', { supportTab: 'faq', reportTopic: 'Transaction issue' })}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
          >
            <MaterialIcon name="flag" className="text-[18px]" />
            <span className="text-label-lg">Report a Problem</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('transactions')}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
          >
            <span className="text-label-lg">Back to Transaction History</span>
          </button>
        </div>
      </div>
    </AppShell>
  );
};
