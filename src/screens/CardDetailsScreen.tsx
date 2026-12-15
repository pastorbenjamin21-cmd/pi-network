import React, { useState } from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';

export const CardDetailsScreen: React.FC = () => {
  const { navigate, applicationData, showToast } = useApp();

  const [revealed, setRevealed] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authError, setAuthError] = useState(false);

  const openAuthModal = () => {
    setAuthError(false);
    setAuthModalOpen(true);
  };

  const handleBiometricPass = () => {
    setAuthModalOpen(false);
    setRevealed(true);
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText('4532891022344829');
    } catch {
      // Fallback if clipboard blocked in iframe
    }
    showToast('Mock card number copied');
  };

  const shortCardholder = (() => {
    const parts = (applicationData.fullName || 'Alexander Chen').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].toUpperCase();
    return `${parts[0][0]}. ${parts.slice(1).join(' ')}`.toUpperCase();
  })();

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
        <h1 className="font-headline text-title-lg text-light-on-primary">Card Details</h1>
      </div>
      <span className="inline-flex items-center gap-1 font-label text-label-md text-pi-gold whitespace-nowrap">
        <MaterialIcon name="lock" className="text-[16px]" />
        <span>Protected</span>
      </span>
    </header>
  );

  return (
    <AppShell header={header}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Card Visual */}
        <section className="md:col-span-6 bg-pi-purple text-light-on-primary rounded-lg p-5 flex flex-col gap-5 border border-pi-purple-dark">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-7 h-7 rounded-full bg-pi-gold text-on-pi-gold flex items-center justify-center font-headline text-title-md"
                aria-hidden="true"
              >
                π
              </span>
              <span className="font-headline text-title-md text-light-on-primary">Pi Network</span>
            </div>
            <span className="font-label text-label-md text-pi-gold">MOCK CREDENTIALS</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-body text-body-sm text-light-inverse-primary">Card Number</span>
            <span className="font-mono text-title-lg text-light-on-primary tracking-widest tabular-nums">
              {revealed ? '4532 8910 2234 4829' : '•••• •••• •••• 4829'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-light-on-primary/20">
            <div>
              <p className="font-body text-body-sm text-light-inverse-primary">Cardholder</p>
              <p className="font-label text-label-md text-light-on-primary truncate">
                {shortCardholder}
              </p>
            </div>
            <div>
              <p className="font-body text-body-sm text-light-inverse-primary">Expiry</p>
              <p className="font-mono text-mono-sm text-light-on-primary tabular-nums">09/29</p>
            </div>
            <div>
              <p className="font-body text-body-sm text-light-inverse-primary">CVV</p>
              <p className="font-mono text-mono-sm text-light-on-primary tabular-nums">
                {revealed ? '842' : '•••'}
              </p>
            </div>
          </div>
        </section>

        {/* Security Notice & Controls */}
        <div className="md:col-span-6 flex flex-col gap-4">
          <div
            role="alert"
            className="flex items-start gap-3 p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface"
          >
            <MaterialIcon name="shield" className="text-[20px] text-light-primary shrink-0 mt-0.5" />
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Sensitive details are masked by default and automatically hidden when you leave this
              screen. Values shown are simulated mock data.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {!revealed ? (
              <button
                type="button"
                onClick={openAuthModal}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
              >
                <MaterialIcon name="visibility" className="text-[20px]" />
                <span className="text-label-lg">Reveal Card Details</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
                >
                  <MaterialIcon name="content_copy" className="text-[18px]" />
                  <span className="text-label-lg">Copy Number</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
                >
                  <MaterialIcon name="visibility_off" className="text-[18px]" />
                  <span className="text-label-lg">Hide Details</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
            >
              <span className="text-label-lg">Back to Dashboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* Simulated Reauthentication Modal */}
      {authModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-end sm:items-center justify-center p-4"
          onClick={() => setAuthModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-5 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Verify Identity
              </h2>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close verification"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Simulated reauthentication required before revealing mock card details.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleBiometricPass}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100"
              >
                <MaterialIcon name="fingerprint" className="text-[20px]" />
                <span className="text-label-lg">Simulate Biometric Pass</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthError(true)}
                className="min-h-[44px] px-4 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-error font-label text-label-md hover:bg-light-error-container/30 transition-colors duration-100"
              >
                Simulate Auth Failure
              </button>
            </div>
            {authError && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                Authentication failed. Please try again.
              </p>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
};
