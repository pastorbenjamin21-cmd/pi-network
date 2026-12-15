import React from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';
import { EligibilityState } from '../types';

const BANNER_CONFIG: Record<
  Exclude<EligibilityState, 'loading'>,
  { cls: string; icon: string; title: string; desc: string }
> = {
  eligible: {
    cls: 'flex items-start gap-3 p-4 rounded-lg bg-light-success-container text-light-on-success-container',
    icon: 'check_circle',
    title: 'You meet current prototype prerequisites',
    desc: 'All demonstration checks passed. Continue to connect your Pi Wallet.',
  },
  incomplete: {
    cls: 'flex items-start gap-3 p-4 rounded-lg bg-light-warning-container text-light-on-warning-container',
    icon: 'warning',
    title: 'Prerequisite incomplete',
    desc: 'One or more account or identity requirements must be completed before applying.',
  },
  region: {
    cls: 'flex items-start gap-3 p-4 rounded-lg bg-light-warning-container text-light-on-warning-container',
    icon: 'public_off',
    title: 'Region not yet supported',
    desc: 'Virtual Card availability in your region is pending issuer confirmation.',
  },
  ineligible: {
    cls: 'flex items-start gap-3 p-4 rounded-lg bg-light-error-container text-light-on-error-container',
    icon: 'block',
    title: 'Currently not eligible',
    desc: 'Your account does not currently meet the proposed Virtual Card criteria.',
  },
  failed: {
    cls: 'flex items-start gap-3 p-4 rounded-lg bg-light-error-container text-light-on-error-container',
    icon: 'error',
    title: 'Eligibility check failed',
    desc: 'We could not complete the check right now. Please retry in a moment.',
  },
  unavailable: {
    cls: 'flex items-start gap-3 p-4 rounded-lg bg-light-surface-container text-light-on-surface',
    icon: 'engineering',
    title: 'Feature temporarily unavailable',
    desc: 'Virtual Card applications are paused while issuer integration is being finalised.',
  },
};

export const EligibilityScreen: React.FC = () => {
  const { navigate, eligibilityState, setEligibilityState } = useApp();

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
        <h1 className="font-headline text-title-lg text-light-on-primary">Eligibility Check</h1>
      </div>
      <span className="font-label text-label-md text-pi-gold whitespace-nowrap">Step 1 of 4</span>
    </header>
  );

  const banner = eligibilityState !== 'loading' ? BANNER_CONFIG[eligibilityState] : null;

  const regionFailed = eligibilityState === 'region';
  const identityIncomplete = eligibilityState === 'incomplete';
  const accountIneligible = eligibilityState === 'ineligible';

  return (
    <AppShell header={header}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left Column: Demo State Switcher & Result Banner */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <section className="bg-light-surface-container border border-light-outline-variant rounded-lg p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-on-surface">
                Prototype State Preview
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Simulated
              </span>
            </div>
            <select
              value={eligibilityState}
              onChange={(e) => setEligibilityState(e.target.value as EligibilityState)}
              aria-label="Select eligibility state"
              className="w-full min-h-[40px] px-3 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              <option value="eligible">Eligible (Ready to Continue)</option>
              <option value="incomplete">Prerequisite Incomplete</option>
              <option value="region">Region Unsupported</option>
              <option value="ineligible">Not Eligible</option>
              <option value="loading">Checking Eligibility (Loading)</option>
              <option value="failed">Eligibility Check Failed</option>
              <option value="unavailable">Feature Temporarily Unavailable</option>
            </select>
          </section>

          {banner && (
            <div role="status" className={banner.cls}>
              <MaterialIcon name={banner.icon} className="text-[22px] shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md">{banner.title}</h2>
                <p className="font-body text-body-sm">{banner.desc}</p>
              </div>
            </div>
          )}

          {eligibilityState === 'loading' && (
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <MaterialIcon
                  name="progress_activity"
                  className="text-[22px] text-light-primary animate-spin"
                />
                <p className="font-title text-title-md text-light-on-surface">
                  Checking eligibility criteria...
                </p>
              </div>
              <div className="h-4 w-3/4 rounded-sm bg-light-surface-container-high animate-pulse" />
              <div className="h-4 w-1/2 rounded-sm bg-light-surface-container-high animate-pulse" />
            </section>
          )}
        </div>

        {/* Right Column: Checklist & Actions */}
        <div className="md:col-span-7 flex flex-col gap-4">
          {eligibilityState !== 'loading' && (
            <section className="flex flex-col gap-2.5">
              <h3 className="font-headline text-title-md text-light-on-surface">
                Prerequisites Checklist
              </h3>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant/60">
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MaterialIcon
                      name={accountIneligible ? 'cancel' : 'check_circle'}
                      className={`text-[20px] mt-0.5 shrink-0 ${
                        accountIneligible ? 'text-light-error' : 'text-light-success'
                      }`}
                    />
                    <div>
                      <p className="font-label text-label-lg text-light-on-surface">
                        Pi Network Account Standing
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Active Pioneer account in good standing.
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-label text-label-md shrink-0 ${
                      accountIneligible ? 'text-light-error' : 'text-light-success'
                    }`}
                  >
                    {accountIneligible ? 'Not Met' : 'Passed'}
                  </span>
                </div>

                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MaterialIcon
                      name={regionFailed ? 'warning' : 'check_circle'}
                      className={`text-[20px] mt-0.5 shrink-0 ${
                        regionFailed ? 'text-light-warning' : 'text-light-success'
                      }`}
                    />
                    <div>
                      <p className="font-label text-label-lg text-light-on-surface">
                        Supported Region
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Subject to confirmed issuer coverage.
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-label text-label-md shrink-0 ${
                      regionFailed ? 'text-light-warning' : 'text-light-success'
                    }`}
                  >
                    {regionFailed ? 'Unsupported' : 'Confirmed'}
                  </span>
                </div>

                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MaterialIcon
                      name={identityIncomplete ? 'warning' : 'check_circle'}
                      className={`text-[20px] mt-0.5 shrink-0 ${
                        identityIncomplete ? 'text-light-warning' : 'text-light-success'
                      }`}
                    />
                    <div>
                      <p className="font-label text-label-lg text-light-on-surface">
                        Age &amp; Identity Requirements
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Confirmed when issuer requirements are finalised.
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-label text-label-md shrink-0 ${
                      identityIncomplete ? 'text-light-warning' : 'text-light-success'
                    }`}
                  >
                    {identityIncomplete ? 'Incomplete' : 'Ready'}
                  </span>
                </div>

                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MaterialIcon
                      name="check_circle"
                      className="text-[20px] text-light-success mt-0.5 shrink-0"
                    />
                    <div>
                      <p className="font-label text-label-lg text-light-on-surface">
                        Pi Wallet Readiness
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Wallet available for approved session connection.
                      </p>
                    </div>
                  </div>
                  <span className="font-label text-label-md text-light-success shrink-0">Ready</span>
                </div>
              </div>
            </section>
          )}

          {/* Actions */}
          <div className="flex flex-col gap-2.5 pt-2">
            {eligibilityState === 'eligible' && (
              <button
                type="button"
                onClick={() => navigate('wallet')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
              >
                <span className="font-label text-label-lg">Continue Application</span>
                <MaterialIcon name="arrow_forward" className="text-[18px]" />
              </button>
            )}
            {eligibilityState === 'failed' && (
              <button
                type="button"
                onClick={() => setEligibilityState('eligible')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
              >
                <MaterialIcon name="refresh" className="text-[18px]" />
                <span className="font-label text-label-lg">Retry Eligibility Check</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Return to Pi Home</span>
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
