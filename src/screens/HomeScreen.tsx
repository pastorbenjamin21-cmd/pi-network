import React, { useState } from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';

export const HomeScreen: React.FC = () => {
  const { navigate, showToast, walletState } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const walletStatusLabel =
    walletState === 'connected'
      ? 'Mainnet Wallet: Linked (Simulated)'
      : walletState === 'disconnected'
        ? 'Mainnet Wallet: Disconnected (Demo)'
        : 'Mainnet Wallet: Linked (Simulated)';

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open Pi Network menu"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="menu" />
        </button>
        <div className="flex items-center gap-2">
          <span
            className="w-8 h-8 rounded-full bg-pi-gold text-on-pi-gold flex items-center justify-center font-headline text-title-md"
            aria-hidden="true"
          >
            π
          </span>
          <span className="font-headline text-title-lg text-light-on-primary whitespace-nowrap">
            Pi Network
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => navigate('support')}
          aria-label="Help and Support"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="help_outline" />
        </button>
        <button
          type="button"
          onClick={() => showToast('No new network announcements')}
          aria-label="Notifications"
          className="relative inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="notifications" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-pi-gold" aria-hidden="true" />
        </button>
      </div>
    </header>
  );

  return (
    <AppShell header={header} bottomNavMode="home">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-start">
        {/* Left / Top Column: Balance & Utilities */}
        <div className="md:col-span-5 flex flex-col gap-4">
          {/* Existing Pi Balance & Mining Summary */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Total Mined Balance
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-success-container text-light-on-success-container font-label">
                <MaterialIcon name="bolt" className="text-[14px]" />
                <span className="text-label-md">Mining Active</span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-headline text-display-lg-mobile text-light-on-surface tabular-nums">
                1,428.64 π
              </p>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                0.084 π/hr
              </span>
            </div>
            <div className="pt-2 border-t border-light-outline-variant/60 flex items-center justify-between gap-2">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {walletStatusLabel}
              </span>
              <button
                type="button"
                onClick={() => navigate('wallet')}
                className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap shrink-0"
              >
                Wallet Status
              </button>
            </div>
          </section>

          {/* Existing Pi Network Ecosystem Shortcuts */}
          <section className="flex flex-col gap-2.5">
            <h2 className="font-headline text-title-md text-light-on-surface">
              Pi Ecosystem Utilities
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center gap-3 hover:bg-light-surface-container-low transition-colors duration-100 text-left min-h-[68px]"
              >
                <span className="w-9 h-9 rounded-md bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                  <MaterialIcon name="dashboard" className="text-[20px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-label text-label-md text-light-on-surface truncate">
                    Card Dashboard
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    Demo view
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => navigate('status')}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 flex items-center gap-3 hover:bg-light-surface-container-low transition-colors duration-100 text-left min-h-[68px]"
              >
                <span className="w-9 h-9 rounded-md bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                  <MaterialIcon name="assignment_turned_in" className="text-[20px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-label text-label-md text-light-on-surface truncate">
                    App Status
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    Track review
                  </p>
                </div>
              </button>
            </div>
          </section>
        </div>

        {/* Right / Main Column: Virtual Card Feature Entry Point */}
        <article className="md:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 md:p-5 flex flex-col gap-3.5">
          <header className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-md bg-pi-purple text-light-on-primary flex items-center justify-center shrink-0">
                <MaterialIcon name="credit_card" />
              </div>
              <div>
                <h1 className="font-headline text-title-lg text-light-on-surface">
                  Pi Virtual Card
                </h1>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Connected Pi Wallet feature
                </p>
              </div>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label shrink-0"
            >
              <span className="font-label text-label-md">Proposed</span>
            </span>
          </header>

          {/* Compact Visual Virtual Card Preview */}
          <div className="bg-pi-purple text-light-on-primary rounded-lg p-4 md:p-5 flex flex-col gap-4 border border-pi-purple-dark">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-6 h-6 rounded-full bg-pi-gold text-on-pi-gold flex items-center justify-center font-headline text-label-md"
                  aria-hidden="true"
                >
                  π
                </span>
                <span className="font-label text-label-md text-light-on-primary">Pi Network</span>
              </div>
              <span className="font-label text-label-md text-pi-gold">VIRTUAL</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-on-primary tracking-wider tabular-nums">
                •••• •••• •••• 4829
              </span>
              <MaterialIcon name="contactless" className="text-[20px] text-pi-gold" />
            </div>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Explore applying for and managing a digital payment card through your connected Pi
            Wallet. Availability, issuer, and supported regions are subject to confirmation.
          </p>

          <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-light-surface-container-low">
            <MaterialIcon name="info" className="text-[18px] text-light-primary shrink-0" />
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Interactive prototype using simulated data.
            </span>
          </div>

          <footer className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => navigate('overview')}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
            >
              <span className="text-label-lg">Explore Virtual Card</span>
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => navigate('how-it-works')}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
            >
              <span className="text-label-lg">Learn More</span>
            </button>
          </footer>
        </article>
      </div>

      {/* Pioneer Menu Modal Drawer (Mobile) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex justify-start"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] bg-light-surface-container-lowest min-h-screen flex flex-col border-r border-light-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-pi-purple text-light-on-primary p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-pi-gold text-on-pi-gold flex items-center justify-center font-headline text-title-md">
                  π
                </span>
                <span className="font-headline text-title-md">Pioneer Menu</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-pi-purple-dark"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <div className="p-3 flex flex-col gap-1">
              {[
                { id: 'overview' as const, icon: 'credit_card', label: 'Virtual Card Overview' },
                { id: 'eligibility' as const, icon: 'fact_check', label: 'Check Eligibility' },
                { id: 'status' as const, icon: 'pending_actions', label: 'Application Status' },
                { id: 'dashboard' as const, icon: 'dashboard', label: 'Virtual Card Dashboard' },
                { id: 'support' as const, icon: 'help', label: 'Help & Support' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate(item.id);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-md hover:bg-light-surface-container-low text-light-on-surface font-label text-label-lg text-left"
                >
                  <MaterialIcon name={item.icon} className="text-[20px] text-light-primary" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};
