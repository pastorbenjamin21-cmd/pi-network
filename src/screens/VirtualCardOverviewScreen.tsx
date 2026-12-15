import React from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';

export const VirtualCardOverviewScreen: React.FC = () => {
  const { navigate, applicationData } = useApp();

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="Back to Pi Network Home"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">
          Virtual Card Overview
        </h1>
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
    <AppShell header={header}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left Column: Intro, Card Visual & Actions */}
        <div className="md:col-span-6 flex flex-col gap-4">
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Pi Network Virtual Card
              </h2>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                Prototype
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              A proposed digital payment card experience designed to work alongside your Pi Wallet,
              subject to confirmed issuer, regional, and payment model availability.
            </p>

            {/* Visual Virtual Card Preview */}
            <div className="bg-pi-purple text-light-on-primary rounded-lg p-5 flex flex-col gap-6 border border-pi-purple-dark">
              <div className="flex items-center justify-between">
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
                <span className="font-label text-label-md px-2 py-0.5 rounded-sm bg-pi-purple-dark text-pi-gold">
                  SIMULATED PREVIEW
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-body text-body-sm text-light-inverse-primary">
                  Card Number
                </span>
                <span className="font-mono text-title-lg text-light-on-primary tracking-widest tabular-nums">
                  •••• •••• •••• 4829
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-light-on-primary/20">
                <div>
                  <p className="font-body text-body-sm text-light-inverse-primary">Cardholder</p>
                  <p className="font-label text-label-md text-light-on-primary uppercase">
                    {applicationData.fullName ? `${applicationData.fullName} (DEMO)` : 'PIONEER DEMO'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-body text-body-sm text-light-inverse-primary">Valid Thru</p>
                  <p className="font-mono text-mono-sm text-light-on-primary tabular-nums">09/29</p>
                </div>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => navigate('eligibility')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Get Started</span>
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => navigate('how-it-works')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
            >
              <span className="font-label text-label-lg">How It Works</span>
            </button>
          </div>
        </div>

        {/* Right Column: Key Capabilities & Disclosures */}
        <div className="md:col-span-6 flex flex-col gap-4">
          <section className="flex flex-col gap-2.5">
            <h3 className="font-headline text-title-md text-light-on-surface">Key Capabilities</h3>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant/60">
              {[
                {
                  icon: 'smartphone',
                  title: 'Digital card access',
                  desc: 'View and manage your virtual card directly inside the Pi Network app.',
                },
                {
                  icon: 'shopping_bag',
                  title: 'Convenient online payment experience',
                  desc: 'Use supported card details for eligible online merchants where accepted.',
                },
                {
                  icon: 'receipt_long',
                  title: 'Transaction visibility',
                  desc: 'Monitor card activity, statuses, and reference details in one place.',
                },
                {
                  icon: 'tune',
                  title: 'Security and spending controls',
                  desc: 'Freeze your card or adjust spending limits where supported by the issuer.',
                },
              ].map((item) => (
                <div key={item.title} className="p-3.5 flex items-start gap-3">
                  <MaterialIcon
                    name={item.icon}
                    className="text-[20px] text-light-primary mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="font-label text-label-lg text-light-on-surface">{item.title}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <h3 className="font-headline text-title-md text-light-on-surface">
              Important Information
            </h3>
            <div className="flex flex-col gap-2.5 text-body-sm text-light-on-surface-variant">
              <p>
                <strong className="text-light-on-surface font-semibold">
                  Eligibility &amp; Availability:
                </strong>{' '}
                Access depends on account standing, supported regions, and issuer confirmation.
              </p>
              <p>
                <strong className="text-light-on-surface font-semibold">Payment Model:</strong>{' '}
                Final funding methods, conversion rules, and applicable fees will be disclosed
                before confirmation.
              </p>
              <p>
                <strong className="text-light-on-surface font-semibold">
                  Security &amp; Privacy:
                </strong>{' '}
                Pi Network never requests your wallet passphrase or private keys to connect your Pi
                Wallet.
              </p>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
};
