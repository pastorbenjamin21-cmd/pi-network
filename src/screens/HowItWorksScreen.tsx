import React from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';

const JOURNEY_STEPS = [
  {
    step: 1,
    title: 'Check your eligibility',
    desc: 'Confirm your Pi account standing, supported region status, and any required prerequisites.',
  },
  {
    step: 2,
    title: 'Connect your Pi Wallet securely',
    desc: 'Approve a secure wallet session. Pi Network never asks for your passphrase or private keys.',
  },
  {
    step: 3,
    title: 'Complete application requirements',
    desc: 'Review terms and disclosures, then submit the required details for your region.',
  },
  {
    step: 4,
    title: 'Wait for application review',
    desc: 'Track your application status and receive updates if additional verification is needed.',
  },
  {
    step: 5,
    title: 'Access your Virtual Card if approved',
    desc: 'Activate your card and view masked details behind reauthentication protection.',
  },
  {
    step: 6,
    title: 'Manage your card and transactions',
    desc: 'Monitor transaction history, freeze your card if needed, and manage limits where supported.',
  },
];

export const HowItWorksScreen: React.FC = () => {
  const { navigate } = useApp();

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('overview')}
          aria-label="Back to Overview"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">How It Works</h1>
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
      <section className="flex flex-col gap-1.5">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Your Virtual Card Journey
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          Follow six clear steps from checking your eligibility to managing your digital card inside
          Pi Network.
        </p>
      </section>

      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {JOURNEY_STEPS.map((item) => (
          <li
            key={item.step}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex items-start gap-3.5"
          >
            <span
              className="w-8 h-8 rounded-full bg-pi-purple text-light-on-primary flex items-center justify-center font-headline text-label-lg shrink-0"
              aria-hidden="true"
            >
              {item.step}
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">{item.desc}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div
          role="alert"
          className="md:col-span-8 flex items-start gap-3 p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface"
        >
          <MaterialIcon name="info" className="text-[20px] text-light-primary shrink-0 mt-0.5" />
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Important: Availability, card issuer, supported currencies, and fees are subject to final
            confirmation. This prototype demonstrates the proposed user experience.
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col">
          <button
            type="button"
            onClick={() => navigate('eligibility')}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
          >
            <span className="text-label-lg">Continue to Eligibility</span>
            <MaterialIcon name="arrow_forward" className="text-[18px]" />
          </button>
        </div>
      </div>
    </AppShell>
  );
};
