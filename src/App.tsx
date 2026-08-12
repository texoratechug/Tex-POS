import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { POSProvider, usePOS } from './context/POSContext';
import { Toast } from './components/Toast';

import { SplashScreen } from './screens/SplashScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { TexposLoginScreen } from './screens/TexposLoginScreen';
import { HardwareLoginScreen } from './screens/HardwareLoginScreen';
import { MainMenuScreen } from './screens/MainMenuScreen';
import { StartWorkScreen } from './screens/StartWorkScreen';
import { POSTerminalScreen } from './screens/POSTerminalScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { TicketsScreen } from './screens/TicketsScreen';
import { ReportsScreen } from './screens/ReportsScreen';
import { AccountsScreen } from './screens/AccountsScreen';
import { ManageScreen } from './screens/ManageScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { InventoryScreen } from './screens/InventoryScreen';
import { CustomersScreen } from './screens/CustomersScreen';
import { SalesScreen } from './screens/SalesScreen';

const MainRouter: React.FC = () => {
  const { currentScreen } = usePOS();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'welcome':
        return <WelcomeScreen />;
      case 'login_users':
        return <TexposLoginScreen />;
      case 'pin_login':
        return <HardwareLoginScreen />;
      case 'main_menu':
        return <MainMenuScreen />;
      case 'start_work':
        return <StartWorkScreen />;
      case 'pos':
        return <POSTerminalScreen />;
      case 'checkout':
        return <CheckoutScreen />;
      case 'tickets':
        return <TicketsScreen />;
      case 'reports':
        return <ReportsScreen />;
      case 'accounts':
        return <AccountsScreen />;
      case 'manage':
        return <ManageScreen />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'inventory':
        return <InventoryScreen />;
      case 'customers':
        return <CustomersScreen />;
      case 'sales':
        return <SalesScreen />;
      default:
        return <SplashScreen />;
    }
  };

  return (
    <div className="w-full h-full min-h-screen bg-background overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.15 }}
          className="w-full h-full min-h-screen"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <POSProvider>
      <MainRouter />
    </POSProvider>
  );
}
