import React from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';
import { ApplicationStatusState } from '../types';

const STATUS_CONFIG: Record<
  ApplicationStatusState,
  { cls: string; icon: string; label: string; explain: string; tlIcon: string; tlColor: string }
> = {
  approved: {
    cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-success-container text-light-on-success-container font-label',
    icon: 'check_circle',
    label: 'Approved',
    explain:
      'Your simulated Virtual Card application is approved. You can now access the Virtual Card Dashboard.',
    tlIcon: 'check_circle',
    tlColor: 'text-light-success',
  },
  pending: {
    cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-warning-container text-light-on-warning-container font-label',
    icon: 'schedule',
    label: 'Pending Review',
    explain:
      'Your application is currently under review. No action is needed from you right now.',
    tlIcon: 'radio_button_unchecked',
    tlColor: 'text-light-warning',
  },
  submitted: {
    cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-primary font-label',
    icon: 'send',
    label: 'Submitted',
    explain: 'We received your application and placed it in the review queue.',
    tlIcon: 'radio_button_unchecked',
    tlColor: 'text-light-primary',
  },
  additional: {
    cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-warning-container text-light-on-warning-container font-label',
    icon: 'info',
    label: 'Info Required',
    explain:
      'Additional verification details are needed before your application can proceed.',
    tlIcon: 'pending',
    tlColor: 'text-light-warning',
  },
  declined: {
    cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-error-container text-light-on-error-container font-label',
    icon: 'error',
    label: 'Declined',
    explain:
      'This simulated application could not be approved. Contact support for more information.',
    tlIcon: 'cancel',
    tlColor: 'text-light-error',
  },
  cancelled: {
    cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label',
    icon: 'close',
    label: 'Cancelled',
    explain: 'This application was cancelled at your request.',
    tlIcon: 'cancel',
    tlColor: 'text-light-on-surface-variant',
  },
  unavailable: {
    cls: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label',
    icon: 'cloud_off',
    label: 'Unavailable',
    explain: 'Application review status is temporarily unavailable. Please refresh shortly.',
    tlIcon: 'help',
    tlColor: 'text-light-on-surface-variant',
  },
};

export const ApplicationStatusScreen: React.FC = () => {
  const { navigate, applicationStatus, setApplicationStatus, applicationSubmittedDate, showToast } =
    useApp();

  const cfg = STATUS_CONFIG[applicationStatus];

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="Back to Home"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">Application Status</h1>
      </div>
      <button
        type="button"
        onClick={() => showToast('Application status refreshed')}
        aria-label="Refresh status"
        className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
      >
        <MaterialIcon name="refresh" />
      </button>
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
                Application Status Preview
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Simulated
              </span>
            </div>
            <select
              value={applicationStatus}
              onChange={(e) => setApplicationStatus(e.target.value as ApplicationStatusState)}
              aria-label="Select application status"
              className="w-full min-h-[40px] px-3 py-1.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              <option value="approved">Approved (Ready for Dashboard)</option>
              <option value="pending">Pending Review</option>
              <option value="submitted">Submitted</option>
              <option value="additional">Additional Information Required</option>
              <option value="declined">Declined</option>
              <option value="cancelled">Application Cancelled</option>
              <option value="unavailable">Review Status Unavailable</option>
            </select>
          </section>

          {/* Reference & Status Card */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Mock Reference
                </p>
                <p className="font-mono text-mono-md text-light-on-surface">PI-VC-2026-84920</p>
              </div>
              <span role="status" className={cfg.cls}>
                <MaterialIcon name={cfg.icon} className="text-[16px]" />
                <span className="text-label-md">{cfg.label}</span>
              </span>
            </div>

            <div className="pt-2 border-t border-light-outline-variant/60 flex justify-between text-body-sm text-light-on-surface-variant">
              <span>Submitted</span>
              <span>{applicationSubmittedDate}</span>
            </div>

            <p className="font-body text-body-md text-light-on-surface">{cfg.explain}</p>
          </section>
        </div>

        <div className="md:col-span-6 flex flex-col gap-4">
          {/* Progress Timeline */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <h2 className="font-headline text-title-md text-light-on-surface">
              Progress Timeline
            </h2>
            <ol className="flex flex-col gap-3">
              <li className="flex items-center gap-3">
                <MaterialIcon
                  name="check_circle"
                  className="text-[20px] text-light-success shrink-0"
                />
                <span className="font-body text-body-md text-light-on-surface">
                  Application Submitted
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MaterialIcon
                  name="check_circle"
                  className="text-[20px] text-light-success shrink-0"
                />
                <span className="font-body text-body-md text-light-on-surface">
                  Eligibility &amp; Wallet Verification
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MaterialIcon name={cfg.tlIcon} className={`text-[20px] ${cfg.tlColor} shrink-0`} />
                <span className="font-body text-body-md text-light-on-surface">
                  Card Provisioned (Simulated)
                </span>
              </li>
            </ol>
          </section>

          {/* Actions */}
          <div className="flex flex-col gap-2.5 pt-1">
            {applicationStatus === 'approved' && (
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
              >
                <span className="text-label-lg">Access Virtual Card Dashboard</span>
                <MaterialIcon name="arrow_forward" className="text-[18px]" />
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('support')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
            >
              <span className="text-label-lg">Help &amp; Support</span>
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
