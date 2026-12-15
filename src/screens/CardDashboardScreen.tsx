import React, { useState } from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';
import { CardState } from '../types';

const CARD_STATE_MAP: Record<
  CardState,
  { cls: string; icon: string; text: string; freezeLabel: string }
> = {
  active: {
    cls: 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-success-container text-light-on-success-container font-label',
    icon: 'check_circle',
    text: 'Active',
    freezeLabel: 'Freeze',
  },
  frozen: {
    cls: 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-warning-container text-light-on-warning-container font-label',
    icon: 'ac_unit',
    text: 'Frozen',
    freezeLabel: 'Unfreeze',
  },
  pending: {
    cls: 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container text-light-primary font-label',
    icon: 'schedule',
    text: 'Pending',
    freezeLabel: 'Freeze',
  },
  expired: {
    cls: 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-error-container text-light-on-error-container font-label',
    icon: 'event_busy',
    text: 'Expired',
    freezeLabel: 'Freeze',
  },
  unavailable: {
    cls: 'inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label',
    icon: 'cloud_off',
    text: 'Unavailable',
    freezeLabel: 'Freeze',
  },
};

export const CardDashboardScreen: React.FC = () => {
  const {
    navigate,
    cardState,
    setCardState,
    cardBalance,
    applicationData,
    transactions,
    showToast,
  } = useApp();

  const [freezeModalOpen, setFreezeModalOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<{ title: string; desc: string } | null>(null);

  const cfg = CARD_STATE_MAP[cardState];
  const isFrozen = cardState === 'frozen';

  const confirmFreezeToggle = () => {
    const next: CardState = isFrozen ? 'active' : 'frozen';
    setCardState(next);
    setFreezeModalOpen(false);
    showToast(next === 'frozen' ? 'Virtual card frozen (Simulated)' : 'Virtual card unfrozen (Simulated)');
  };

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="Back to Pi Network Home"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <div>
          <h1 className="font-headline text-title-lg text-light-on-primary">Virtual Card</h1>
          <p className="font-body text-body-sm text-light-inverse-primary">Welcome, Pioneer</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => navigate('support')}
        aria-label="Help and Support"
        className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
      >
        <MaterialIcon name="help_outline" />
      </button>
    </header>
  );

  return (
    <AppShell header={header} bottomNavMode="card">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left Column: State Switcher, Card Visual, Primary Actions */}
        <div className="md:col-span-6 flex flex-col gap-4">
          {/* Demo State Switcher */}
          <section className="bg-light-surface-container border border-light-outline-variant rounded-lg p-3 flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-light-on-surface">
              Card State (Demo)
            </span>
            <select
              value={cardState}
              onChange={(e) => setCardState(e.target.value as CardState)}
              aria-label="Select dashboard card state"
              className="min-h-10 px-2.5 py-1 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              <option value="active">Card Active</option>
              <option value="frozen">Card Frozen</option>
              <option value="pending">Card Pending</option>
              <option value="expired">Card Expired</option>
              <option value="unavailable">Data Unavailable</option>
            </select>
          </section>

          {/* Virtual Card Visual */}
          <section className="bg-pi-purple text-light-on-primary rounded-lg p-5 flex flex-col gap-5 border border-pi-purple-dark">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-7 h-7 rounded-full bg-pi-gold text-on-pi-gold flex items-center justify-center font-headline text-title-md"
                  aria-hidden="true"
                >
                  π
                </span>
                <span className="font-headline text-title-md text-light-on-primary">
                  Pi Network
                </span>
              </div>
              <span role="status" className={cfg.cls}>
                <MaterialIcon name={cfg.icon} className="text-[14px]" />
                <span className="text-label-md">{cfg.text}</span>
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="font-body text-body-sm text-light-inverse-primary">
                  Simulated Balance (Mock)
                </p>
                <p className="font-headline text-display-lg-mobile text-light-on-primary tabular-nums">
                  ${cardBalance.toFixed(2)}
                </p>
              </div>
              <span className="font-label text-label-md text-pi-gold">VIRTUAL</span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-light-on-primary/20">
              <div>
                <p className="font-mono text-mono-md text-light-on-primary tracking-wider tabular-nums">
                  •••• •••• •••• 4829
                </p>
                <p className="font-body text-body-sm text-light-inverse-primary mt-0.5 uppercase">
                  {applicationData.fullName || 'ALEXANDER CHEN'} (DEMO)
                </p>
              </div>
              <div className="text-right">
                <p className="font-body text-body-sm text-light-inverse-primary">Expires</p>
                <p className="font-mono text-mono-sm text-light-on-primary tabular-nums">09/29</p>
              </div>
            </div>
          </section>

          {/* Primary Card Actions */}
          <section className="grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => navigate('card-details')}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col items-center justify-center gap-1.5 text-center hover:bg-light-surface-container-low transition-colors duration-100 min-h-[76px]"
            >
              <MaterialIcon name="visibility" className="text-[22px] text-light-primary" />
              <span className="font-label text-label-md text-light-on-surface">Details</span>
            </button>
            <button
              type="button"
              onClick={() => setFreezeModalOpen(true)}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col items-center justify-center gap-1.5 text-center hover:bg-light-surface-container-low transition-colors duration-100 min-h-[76px]"
            >
              <MaterialIcon name="ac_unit" className="text-[22px] text-light-primary" />
              <span className="font-label text-label-md text-light-on-surface">
                {cfg.freezeLabel}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                setInfoModal({
                  title: 'Simulated Funding',
                  desc: 'Card funding methods, conversion rates, and fees are pending confirmation by the card issuer.',
                })
              }
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col items-center justify-center gap-1.5 text-center hover:bg-light-surface-container-low transition-colors duration-100 min-h-[76px]"
            >
              <MaterialIcon name="add_card" className="text-[22px] text-light-primary" />
              <span className="font-label text-label-md text-light-on-surface">Fund</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('transactions')}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex flex-col items-center justify-center gap-1.5 text-center hover:bg-light-surface-container-low transition-colors duration-100 min-h-[76px]"
            >
              <MaterialIcon name="receipt_long" className="text-[22px] text-light-primary" />
              <span className="font-label text-label-md text-light-on-surface">Activity</span>
            </button>
          </section>
        </div>

        {/* Right Column: Security Notice & Recent Transactions */}
        <div className="md:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <div className="flex items-center gap-2.5">
              <MaterialIcon
                name="verified_user"
                className="text-[18px] text-light-primary shrink-0"
              />
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Sensitive card details require reauthentication
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('card-details')}
              className="font-label text-label-md text-light-primary shrink-0 hover:underline"
            >
              View
            </button>
          </div>

          <section className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-md text-light-on-surface">
                Recent Transactions (Mock)
              </h2>
              <button
                type="button"
                onClick={() => navigate('transactions')}
                className="font-label text-label-md text-light-primary hover:underline"
              >
                See All
              </button>
            </div>

            {cardState !== 'unavailable' ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant/60">
                {transactions.slice(0, 3).map((tx) => {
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
                      className="w-full p-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low transition-colors duration-100 text-left"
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
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {tx.dateShort} • {tx.status}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                        {tx.amount}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 text-center flex flex-col items-center gap-2">
                <MaterialIcon name="cloud_off" className="text-[28px] text-light-on-surface-variant" />
                <p className="font-title text-title-md text-light-on-surface">
                  Dashboard data unavailable
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Unable to load simulated card activity right now.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Freeze Confirmation Modal */}
      {freezeModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-end sm:items-center justify-center p-4"
          onClick={() => setFreezeModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-5 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                {isFrozen ? 'Unfreeze Virtual Card?' : 'Freeze Virtual Card?'}
              </h2>
              <button
                type="button"
                onClick={() => setFreezeModalOpen(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isFrozen
                ? 'Unfreezing your card re-enables online purchases and restores active card access.'
                : 'Temporarily freezing your card blocks new purchases while keeping your card history intact. You can unfreeze it at any time.'}
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={confirmFreezeToggle}
                className="min-h-[44px] px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-pi-purple-dark transition-colors duration-100"
              >
                {isFrozen ? 'Confirm Unfreeze (Simulated)' : 'Confirm Freeze (Simulated)'}
              </button>
              <button
                type="button"
                onClick={() => setFreezeModalOpen(false)}
                className="min-h-[44px] px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-100"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Info Sheet Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-end sm:items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="w-full max-w-sm bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-5 flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-headline text-title-lg text-light-on-surface">{infoModal.title}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {infoModal.desc}
            </p>
            <button
              type="button"
              onClick={() => setInfoModal(null)}
              className="min-h-[44px] px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-pi-purple-dark transition-colors duration-100"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
};
