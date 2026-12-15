import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ScreenId } from '../types';

export const MaterialIcon: React.FC<{
  name: string;
  className?: string;
  filled?: boolean;
}> = ({ name, className = 'text-[22px]', filled = false }) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    aria-hidden="true"
  >
    {name}
  </span>
);

interface BottomNavItem {
  id: ScreenId;
  label: string;
  icon: string;
}

const HOME_BOTTOM_NAV: BottomNavItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'overview', label: 'Card', icon: 'credit_card' },
  { id: 'wallet', label: 'Wallet', icon: 'account_balance_wallet' },
  { id: 'support', label: 'Support', icon: 'support_agent' },
];

const CARD_BOTTOM_NAV: BottomNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'credit_card' },
  { id: 'transactions', label: 'Transactions', icon: 'receipt_long' },
  { id: 'support', label: 'Support', icon: 'support_agent' },
  { id: 'home', label: 'Pi Home', icon: 'home' },
];

const TABLET_RAIL_ITEMS: { id: ScreenId; label: string; icon: string; match?: ScreenId[] }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'overview', label: 'Overview', icon: 'credit_card', match: ['overview', 'how-it-works'] },
  {
    id: 'eligibility',
    label: 'Apply',
    icon: 'fact_check',
    match: ['eligibility', 'wallet', 'terms', 'application'],
  },
  { id: 'status', label: 'Status', icon: 'assignment_turned_in' },
  { id: 'dashboard', label: 'Card', icon: 'dashboard', match: ['dashboard', 'card-details'] },
  {
    id: 'transactions',
    label: 'Activity',
    icon: 'receipt_long',
    match: ['transactions', 'transaction-details'],
  },
  { id: 'support', label: 'Support', icon: 'support_agent' },
];

const SIDEBAR_GROUPS: { title: string; items: { id: ScreenId; label: string; icon: string }[] }[] = [
  {
    title: 'Pi Ecosystem',
    items: [
      { id: 'home', label: 'Pi Network Home', icon: 'home' },
      { id: 'overview', label: 'Virtual Card Overview', icon: 'credit_card' },
      { id: 'how-it-works', label: 'How It Works', icon: 'route' },
    ],
  },
  {
    title: 'Application Flow',
    items: [
      { id: 'eligibility', label: 'Eligibility Check', icon: 'fact_check' },
      { id: 'wallet', label: 'Connect Pi Wallet', icon: 'account_balance_wallet' },
      { id: 'terms', label: 'Terms & Disclosures', icon: 'gavel' },
      { id: 'application', label: 'Card Application', icon: 'edit_document' },
      { id: 'status', label: 'Application Status', icon: 'assignment_turned_in' },
    ],
  },
  {
    title: 'Card Management',
    items: [
      { id: 'dashboard', label: 'Virtual Card Dashboard', icon: 'dashboard' },
      { id: 'card-details', label: 'Card Details (Secure)', icon: 'lock' },
      { id: 'transactions', label: 'Transactions', icon: 'receipt_long' },
      { id: 'support', label: 'Help & Support', icon: 'support_agent' },
    ],
  },
];

interface AppShellProps {
  header: React.ReactNode;
  bottomNavMode?: 'home' | 'card' | 'none';
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  header,
  bottomNavMode = 'none',
  children,
}) => {
  const { currentScreen, navigate, toastMessage } = useApp();
  const [tabletDrawerOpen, setTabletDrawerOpen] = useState(false);

  const bottomItems =
    bottomNavMode === 'home'
      ? HOME_BOTTOM_NAV
      : bottomNavMode === 'card'
        ? CARD_BOTTOM_NAV
        : null;

  return (
    <div className="min-h-screen bg-light-surface-container-low text-light-on-surface font-body">
      <div className="min-h-screen max-w-7xl mx-auto md:grid md:grid-cols-[88px_minmax(0,1fr)] md:gap-4 md:p-4 lg:grid-cols-[268px_minmax(0,1fr)] lg:gap-6 lg:p-6">
        {/* Tablet Compact Navigation Rail (md to lg) */}
        <aside className="hidden md:flex lg:hidden flex-col sticky top-4 h-[calc(100vh-2rem)] bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
          <div className="bg-pi-purple text-light-on-primary py-3.5 flex flex-col items-center justify-center gap-1.5 shrink-0">
            <span
              className="w-9 h-9 rounded-full bg-pi-gold text-on-pi-gold flex items-center justify-center font-headline text-title-md shrink-0"
              aria-hidden="true"
            >
              π
            </span>
          </div>

          <nav
            aria-label="Tablet Navigation Rail"
            className="flex-1 overflow-y-auto px-1.5 py-2.5 flex flex-col items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setTabletDrawerOpen(true)}
              aria-label="Open all screens menu"
              className="w-full min-h-[48px] rounded-md flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition-colors duration-100"
            >
              <MaterialIcon name="menu" className="text-[22px]" />
              <span className="font-label text-label-sm whitespace-nowrap">Menu</span>
            </button>

            <div className="w-10 border-t border-light-outline-variant/60 my-0.5" />

            {TABLET_RAIL_ITEMS.map((item) => {
              const active = item.match
                ? item.match.includes(currentScreen)
                : currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`w-full min-h-[54px] px-1 py-1.5 rounded-md flex flex-col items-center justify-center gap-0.5 transition-colors duration-100 ${
                    active
                      ? 'bg-light-surface-container text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <MaterialIcon
                    name={item.icon}
                    className={`text-[22px] ${
                      active ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                    filled={active}
                  />
                  <span className="font-label text-label-sm whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Desktop Full Sidebar Navigation (lg and above) */}
        <aside className="hidden lg:flex lg:flex-col lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
          <div className="bg-pi-purple text-light-on-primary px-4 py-4 flex items-center gap-2.5 shrink-0">
            <span
              className="w-8 h-8 rounded-full bg-pi-gold text-on-pi-gold flex items-center justify-center font-headline text-title-md shrink-0"
              aria-hidden="true"
            >
              π
            </span>
            <div className="min-w-0">
              <span className="block font-headline text-title-lg text-light-on-primary whitespace-nowrap">
                Pi Network
              </span>
              <span className="block font-body text-body-sm text-light-inverse-primary whitespace-nowrap">
                Virtual Card Prototype
              </span>
            </div>
          </div>

          <nav
            aria-label="Primary Sidebar Navigation"
            className="flex-1 overflow-y-auto p-3 flex flex-col gap-4"
          >
            {SIDEBAR_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col gap-1">
                <p className="px-3 py-1 font-label text-label-sm text-light-on-surface-variant">
                  {group.title}
                </p>
                {group.items.map((item) => {
                  const active =
                    currentScreen === item.id ||
                    (item.id === 'transactions' && currentScreen === 'transaction-details');
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-left font-label text-label-md transition-colors duration-100 whitespace-nowrap ${
                        active
                          ? 'bg-light-surface-container text-light-primary'
                          : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                      }`}
                    >
                      <MaterialIcon
                        name={item.icon}
                        className={`text-[20px] shrink-0 ${
                          active ? 'text-light-primary' : 'text-light-on-surface-variant'
                        }`}
                        filled={active}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>

          <div className="p-3 border-t border-light-outline-variant/60 bg-light-surface-container-low/60">
            <div className="flex items-center gap-2 text-body-sm text-light-on-surface-variant">
              <MaterialIcon name="info" className="text-[16px] text-light-primary shrink-0" />
              <span>Simulated prototype environment</span>
            </div>
          </div>
        </aside>

        {/* Main Mobile / Tablet / Desktop Content Surface */}
        <div className="min-h-screen md:min-h-0 max-w-md mx-auto md:max-w-none md:mx-0 w-full bg-light-surface flex flex-col border-x md:border border-light-outline-variant/60 md:rounded-lg md:overflow-hidden">
          {header}

          <main
            className={`flex-1 p-4 md:p-5 lg:p-6 flex flex-col gap-4 md:gap-5 ${
              bottomItems ? 'pb-24 md:pb-5 lg:pb-6' : 'pb-8 md:pb-5 lg:pb-6'
            }`}
          >
            {children}
          </main>

          {bottomItems && (
            <nav
              aria-label={
                bottomNavMode === 'home' ? 'Pi Network Navigation' : 'Virtual Card Navigation'
              }
              className="md:hidden sticky bottom-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1.5 grid grid-cols-4 gap-1"
            >
              {bottomItems.map((item) => {
                const active = currentScreen === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`flex flex-col items-center justify-center min-h-[48px] rounded-md transition-colors duration-100 ${
                      active
                        ? 'text-light-primary bg-light-surface-container-low'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <MaterialIcon name={item.icon} className="text-[22px]" filled={active} />
                    <span className="font-label text-label-md whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </div>

      {/* Tablet Expanded Navigation Drawer */}
      {tabletDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex justify-start lg:hidden"
          onClick={() => setTabletDrawerOpen(false)}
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
                <span className="font-headline text-title-md">Pi Network Menu</span>
              </div>
              <button
                type="button"
                onClick={() => setTabletDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-pi-purple-dark"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 flex flex-col gap-4">
              {SIDEBAR_GROUPS.map((group) => (
                <div key={group.title} className="flex flex-col gap-1">
                  <p className="px-3 py-1 font-label text-label-sm text-light-on-surface-variant">
                    {group.title}
                  </p>
                  {group.items.map((item) => {
                    const active = currentScreen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setTabletDrawerOpen(false);
                          navigate(item.id);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-left font-label text-label-md transition-colors duration-100 whitespace-nowrap ${
                          active
                            ? 'bg-light-surface-container text-light-primary'
                            : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                        }`}
                      >
                        <MaterialIcon
                          name={item.icon}
                          className={`text-[20px] shrink-0 ${
                            active ? 'text-light-primary' : 'text-light-on-surface-variant'
                          }`}
                          filled={active}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Global Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 bg-light-inverse-surface text-light-inverse-on-surface px-4 py-2.5 rounded-md font-body text-body-sm shadow-md whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};
