import React, { useEffect, useRef } from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';
import { WalletConnectionState } from '../types';

const STATE_CONFIG: Record<
  WalletConnectionState,
  { wrap: string; icon: string; title: string; desc: string; btn: string }
> = {
  idle: {
    wrap: 'w-14 h-14 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center',
    icon: 'account_balance_wallet',
    title: 'Link your Pi Wallet',
    desc: 'Connect your Pi Wallet to associate your Pioneer identity with your Virtual Card application.',
    btn: 'Connect Pi Wallet (Simulated)',
  },
  connecting: {
    wrap: 'w-14 h-14 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center',
    icon: 'progress_activity',
    title: 'Connecting to Pi Wallet...',
    desc: 'Waiting for simulated session approval. Please do not close this screen.',
    btn: 'Connecting...',
  },
  connected: {
    wrap: 'w-14 h-14 rounded-full bg-light-success-container text-light-on-success-container flex items-center justify-center',
    icon: 'check_circle',
    title: 'Pi Wallet Connected',
    desc: 'Your simulated wallet session is active and ready for the next step.',
    btn: 'Connected',
  },
  failed: {
    wrap: 'w-14 h-14 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center',
    icon: 'error',
    title: 'Connection Failed',
    desc: 'Could not establish a simulated wallet session. Please retry.',
    btn: 'Retry Wallet Connection',
  },
  cancelled: {
    wrap: 'w-14 h-14 rounded-full bg-light-warning-container text-light-on-warning-container flex items-center justify-center',
    icon: 'cancel',
    title: 'Connection Cancelled',
    desc: 'You cancelled the wallet authorization prompt. You can try again whenever ready.',
    btn: 'Try Connecting Again',
  },
  disconnected: {
    wrap: 'w-14 h-14 rounded-full bg-light-surface-container text-light-on-surface-variant flex items-center justify-center',
    icon: 'link_off',
    title: 'Wallet Disconnected',
    desc: 'Your Pi Wallet is currently disconnected. Reconnect to continue your application.',
    btn: 'Reconnect Pi Wallet',
  },
  expired: {
    wrap: 'w-14 h-14 rounded-full bg-light-warning-container text-light-on-warning-container flex items-center justify-center',
    icon: 'timer_off',
    title: 'Connection Expired',
    desc: 'For your security, the simulated wallet session timed out. Please reconnect.',
    btn: 'Reconnect Pi Wallet',
  },
};

export const WalletConnectionScreen: React.FC = () => {
  const { navigate, walletState, setWalletState } = useApp();
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const simulateConnect = () => {
    setWalletState('connecting');
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setWalletState('connected');
    }, 900);
  };

  const cfg = STATE_CONFIG[walletState] || STATE_CONFIG.idle;

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('eligibility')}
          aria-label="Back to Eligibility"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">Connect Pi Wallet</h1>
      </div>
      <span className="font-label text-label-md text-pi-gold whitespace-nowrap">Step 2 of 4</span>
    </header>
  );

  return (
    <AppShell header={header}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-6 flex flex-col gap-4">
          {/* Demo State Switcher */}
          <section className="bg-light-surface-container border border-light-outline-variant rounded-lg p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface">
                Wallet Connection State
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Simulated
              </span>
            </div>
            <select
              value={walletState}
              onChange={(e) => setWalletState(e.target.value as WalletConnectionState)}
              aria-label="Select wallet state"
              className="w-full min-h-[40px] px-3 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              <option value="idle">Wallet Not Connected</option>
              <option value="connecting">Connecting...</option>
              <option value="connected">Connection Successful</option>
              <option value="failed">Connection Failed</option>
              <option value="cancelled">Connection Cancelled</option>
              <option value="disconnected">Wallet Disconnected</option>
              <option value="expired">Connection Expired</option>
            </select>
          </section>

          {/* Wallet Visual & Status */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col items-center text-center gap-3">
            <div className={cfg.wrap}>
              <MaterialIcon
                name={cfg.icon}
                className={`text-[28px] ${walletState === 'connecting' ? 'animate-spin' : ''}`}
              />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">{cfg.title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {cfg.desc}
              </p>
            </div>
            {walletState === 'connected' && (
              <div className="w-full px-3 py-2 rounded-md bg-light-success-container text-light-on-success-container flex items-center justify-between gap-2">
                <span className="font-label text-label-md">Simulated Address</span>
                <span className="font-mono text-mono-sm">GD4K...9X2P</span>
              </div>
            )}
          </section>
        </div>

        <div className="md:col-span-6 flex flex-col gap-4">
          {/* Security Warning */}
          <div
            role="alert"
            className="flex items-start gap-3 p-4 rounded-md bg-light-warning-container text-light-on-warning-container"
          >
            <MaterialIcon name="shield" className="text-[20px] shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-lg">Passphrase Protection</span>
              <span className="font-body text-body-sm">
                Never enter or share your 24-word wallet passphrase or private key here. Approved
                connections use session-level authorization only.
              </span>
            </div>
          </div>

          {/* Permissions & Consent */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2.5">
            <h3 className="font-headline text-title-md text-light-on-surface">
              Requested Permissions
            </h3>
            <ul className="flex flex-col gap-2 text-body-sm text-light-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <MaterialIcon
                  name="verified_user"
                  className="text-[18px] text-light-primary shrink-0 mt-0.5"
                />
                <span>Verify your Pioneer wallet identifier for application linking.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MaterialIcon
                  name="visibility"
                  className="text-[18px] text-light-primary shrink-0 mt-0.5"
                />
                <span>
                  Read-only wallet connection status (no automatic transfers without explicit
                  approval).
                </span>
              </li>
            </ul>
          </section>

          {/* Actions */}
          <div className="flex flex-col gap-2.5 pt-1">
            {walletState !== 'connected' ? (
              <button
                type="button"
                onClick={simulateConnect}
                disabled={walletState === 'connecting'}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark disabled:opacity-70 transition-colors duration-100 whitespace-nowrap"
              >
                <MaterialIcon name="account_balance_wallet" className="text-[20px]" />
                <span className="font-label text-label-lg">{cfg.btn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('terms')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
              >
                <span className="font-label text-label-lg">Continue to Disclosures</span>
                <MaterialIcon name="arrow_forward" className="text-[18px]" />
              </button>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
};
