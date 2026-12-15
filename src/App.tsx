/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { HomeScreen } from './screens/HomeScreen';
import { VirtualCardOverviewScreen } from './screens/VirtualCardOverviewScreen';
import { HowItWorksScreen } from './screens/HowItWorksScreen';
import { EligibilityScreen } from './screens/EligibilityScreen';
import { WalletConnectionScreen } from './screens/WalletConnectionScreen';
import { TermsDisclosuresScreen } from './screens/TermsDisclosuresScreen';
import { ApplicationFormScreen } from './screens/ApplicationFormScreen';
import { ApplicationStatusScreen } from './screens/ApplicationStatusScreen';
import { CardDashboardScreen } from './screens/CardDashboardScreen';
import { CardDetailsScreen } from './screens/CardDetailsScreen';
import { TransactionHistoryScreen } from './screens/TransactionHistoryScreen';
import { TransactionDetailsScreen } from './screens/TransactionDetailsScreen';
import { HelpSupportScreen } from './screens/HelpSupportScreen';

const ScreenRouter: React.FC = () => {
  const { currentScreen } = useApp();

  switch (currentScreen) {
    case 'home':
      return <HomeScreen />;
    case 'overview':
      return <VirtualCardOverviewScreen />;
    case 'how-it-works':
      return <HowItWorksScreen />;
    case 'eligibility':
      return <EligibilityScreen />;
    case 'wallet':
      return <WalletConnectionScreen />;
    case 'terms':
      return <TermsDisclosuresScreen />;
    case 'application':
      return <ApplicationFormScreen />;
    case 'status':
      return <ApplicationStatusScreen />;
    case 'dashboard':
      return <CardDashboardScreen />;
    case 'card-details':
      return <CardDetailsScreen />;
    case 'transactions':
      return <TransactionHistoryScreen />;
    case 'transaction-details':
      return <TransactionDetailsScreen />;
    case 'support':
      return <HelpSupportScreen />;
    default:
      return <HomeScreen />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}
