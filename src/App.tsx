import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wallet, Users, CheckSquare, User, LogOut, Menu, X, Home } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { useAppState } from './hooks/use-app-state';
import { Button } from './components/ui/button';

// Lazy load pages
const Landing = lazy(() => import('./pages/Landing'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Tasks = lazy(() => import('./pages/Tasks'));
const WalletPage = lazy(() => import('./pages/Wallet'));
const Affiliate = lazy(() => import('./pages/Affiliate'));
const Auth = lazy(() => import('./pages/Auth'));

const AppContent = () => {
  const { state, logout } = useAppState();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const isAuthPage = location.pathname === '/auth';
  const isLandingPage = location.pathname === '/';

  if (!state.user && !isAuthPage && !isLandingPage) {
    return <Navigate to="/" replace />;
  }

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Tasks', icon: CheckSquare, path: '/tasks' },
    { label: 'Wallet', icon: Wallet, path: '/wallet' },
    { label: 'Affiliate', icon: Users, path: '/affiliate' },
  ];

  const sidebar = (
    <aside className="hidden md:flex flex-col w-64 bg-card border-r h-screen sticky top-0">
      <div className="p-6 border-b flex items-center gap-2">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/attachments/75c58d53-d1f3-465f-a5d3-6f45f22dd64f/1782172728096_IMG-20260513-WA0054_1_.jpg" 
          alt="Logo" 
          className="w-10 h-10 object-contain rounded-lg shadow-sm bg-white"
        />
        <span className="text-xl font-bold tracking-tight text-primary">GLAMOUR</span>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              location.pathname === item.path
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t">
        <div className="flex items-center gap-3 px-4 py-3 text-muted-foreground">
          <User size={20} />
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{state.user?.name}</p>
            <p className="text-xs truncate">{state.user?.email}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 mt-2 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={logout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  );

  const bottomNav = (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t flex justify-around p-3 z-50">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`flex flex-col items-center gap-1 transition-colors ${
            location.pathname === item.path ? 'text-primary' : 'text-muted-foreground'
          }`}
        >
          <item.icon size={20} />
          <span className="text-[10px] font-medium">{item.label}</span>
        </Link>
      ))}
      <Link
        to="/"
        onClick={(e) => {
          if (state.user) {
            e.preventDefault();
            logout();
          }
        }}
        className="flex flex-col items-center gap-1 text-muted-foreground"
      >
        <LogOut size={20} />
        <span className="text-[10px] font-medium">Logout</span>
      </Link>
    </nav>
  );

  const topBar = (
    <header className="md:hidden flex items-center justify-between p-4 bg-card border-b sticky top-0 z-40">
      <Link to="/" className="flex items-center gap-2">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/attachments/75c58d53-d1f3-465f-a5d3-6f45f22dd64f/1782172728096_IMG-20260513-WA0054_1_.jpg" 
          alt="Logo" 
          className="w-8 h-8 object-contain rounded-lg shadow-sm bg-white"
        />
        <span className="text-lg font-bold tracking-tight text-primary">GLAMOUR</span>
      </Link>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Balance</p>
          <p className="text-sm font-bold text-primary">€{state.user?.balance.toFixed(2)}</p>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {!isAuthPage && !isLandingPage && state.user && sidebar}
      <main className={`flex-1 flex flex-col min-w-0 ${!isAuthPage && !isLandingPage && state.user ? 'md:pb-0 pb-20' : ''}`}>
        {!isAuthPage && !isLandingPage && state.user && topBar}
        <div className="flex-1">
          <Suspense fallback={
            <div className="flex items-center justify-center h-full min-h-[50vh]">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/wallet" element={<WalletPage />} />
              <Route path="/affiliate" element={<Affiliate />} />
              <Route path="*" element={<Navigate to={state.user ? "/dashboard" : "/"} replace />} />
            </Routes>
          </Suspense>
        </div>
        {!isAuthPage && !isLandingPage && state.user && bottomNav}
      </main>
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
