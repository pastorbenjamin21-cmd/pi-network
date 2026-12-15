import React, { useState } from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';
import { TransactionStatus } from '../types';

type FilterOption = 'all' | TransactionStatus;

export const TransactionHistoryScreen: React.FC = () => {
  const { navigate, transactions, cardBalance } = useApp();
  const [activeStatus, setActiveStatus] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();
  const filtered = transactions.filter((tx) => {
    const matchStatus = activeStatus === 'all' || tx.status === activeStatus;
    const matchQuery = !q || tx.merchant.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('dashboard')}
          aria-label="Back to Dashboard"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">Transactions</h1>
      </div>
      <span className="font-mono text-mono-sm text-pi-gold tabular-nums">
        ${cardBalance.toFixed(2)}
      </span>
    </header>
  );

  const filterChips: { value: FilterOption; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'Completed', label: 'Completed' },
    { value: 'Pending', label: 'Pending' },
    { value: 'Declined', label: 'Declined' },
  ];

  const completedCount = transactions.filter((t) => t.status === 'Completed').length;
  const pendingCount = transactions.filter((t) => t.status === 'Pending').length;
  const declinedCount = transactions.filter((t) => t.status === 'Declined').length;

  return (
    <AppShell header={header} bottomNavMode="card">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Filters & Summary Column */}
        <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-3.5">
          {/* Search */}
          <div className="relative flex items-center">
            <MaterialIcon
              name="search"
              className="text-[20px] text-light-on-surface-variant absolute left-3 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search merchant name"
              aria-label="Search transactions"
              className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex items-center md:flex-wrap gap-2 overflow-x-auto pb-1">
            {filterChips.map((chip) => {
              const active = activeStatus === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  onClick={() => setActiveStatus(chip.value)}
                  className={`min-h-[36px] px-3.5 rounded-full font-label text-label-md shrink-0 transition-colors duration-100 whitespace-nowrap ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Activity Summary Card (Tablet & Desktop) */}
          <section className="hidden md:flex flex-col gap-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4">
            <h2 className="font-headline text-title-md text-light-on-surface">
              Activity Summary
            </h2>
            <div className="divide-y divide-light-outline-variant/60 text-body-sm">
              <div className="py-2 flex items-center justify-between">
                <span className="text-light-on-surface-variant">Available Balance</span>
                <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                  ${cardBalance.toFixed(2)}
                </span>
              </div>
              <div className="py-2 flex items-center justify-between">
                <span className="text-light-on-surface-variant">Completed</span>
                <span className="font-mono text-mono-sm text-light-success tabular-nums">
                  {completedCount}
                </span>
              </div>
              <div className="py-2 flex items-center justify-between">
                <span className="text-light-on-surface-variant">Pending</span>
                <span className="font-mono text-mono-sm text-light-warning tabular-nums">
                  {pendingCount}
                </span>
              </div>
              <div className="py-2 flex items-center justify-between">
                <span className="text-light-on-surface-variant">Declined</span>
                <span className="font-mono text-mono-sm text-light-error tabular-nums">
                  {declinedCount}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* List Column */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-3">
          {filtered.length > 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant/60">
              {filtered.map((tx) => {
                const iconWrap =
                  tx.status === 'Pending'
                    ? 'bg-light-warning-container text-light-on-warning-container'
                    : tx.status === 'Declined'
                      ? 'bg-light-error-container text-light-on-error-container'
                      : 'bg-light-surface-container text-light-primary';

                return (
                  <button
                    key={tx.id}
                    type="button"
                    onClick={() => navigate('transaction-details', { transactionId: tx.id })}
                    className="w-full p-3.5 md:px-4 md:py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low transition-colors duration-100 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${iconWrap}`}
                      >
                        <MaterialIcon name={tx.icon} className="text-[20px]" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-title text-title-md text-light-on-surface truncate">
                          {tx.merchant}
                        </p>
                        <p
                          className={`font-body text-body-sm ${
                            tx.status === 'Declined'
                              ? 'text-light-error'
                              : 'text-light-on-surface-variant'
                          }`}
                        >
                          {tx.dateShort} • {tx.status}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`font-mono text-mono-md tabular-nums ${
                          tx.status === 'Declined'
                            ? 'text-light-on-surface-variant'
                            : 'text-light-on-surface'
                        }`}
                      >
                        {tx.amount}
                      </span>
                      <MaterialIcon
                        name="chevron_right"
                        className="hidden md:inline-block text-[20px] text-light-on-surface-variant"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 text-center flex flex-col items-center gap-2">
              <MaterialIcon
                name="receipt_long"
                className="text-[32px] text-light-on-surface-variant"
              />
              <p className="font-title text-title-md text-light-on-surface">
                No matching transactions
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Try adjusting your search or status filter.
              </p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};
