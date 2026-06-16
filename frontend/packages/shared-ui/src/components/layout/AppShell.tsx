import React, { ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '../../store/ui';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../utils';
import Sidebar, { NavItem } from './Sidebar';
import Topbar from './Topbar';
import { ToastContainer } from '../ui/Toast';
import { motion } from 'framer-motion';

interface AppShellProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; path?: string }>;
  actions?: ReactNode;
  sidebarItems?: NavItem[];
  sidebarLogo?: ReactNode;
  showSidebar?: boolean;
  showTopbar?: boolean;
  showClassSelector?: boolean;
  requireAuth?: boolean;
  className?: string;
  contentClassName?: string;
}

const AppShell: React.FC<AppShellProps> = ({
  children,
  title,
  subtitle,
  breadcrumbs,
  actions,
  sidebarItems,
  sidebarLogo,
  showSidebar = true,
  showTopbar = true,
  showClassSelector = true,
  requireAuth = true,
  className,
  contentClassName,
}) => {
  const collapsed = useUIStore((state) => state.sidebarCollapsed);
  const isLoading = useUIStore((state) => state.isLoading);
  const loadingText = useUIStore((state) => state.loadingText);
  const { isAuthenticated, isLoading: authLoading, fetchCurrentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (requireAuth && !isAuthenticated && !authLoading) {
      const initAuth = async () => {
        const token = localStorage.getItem('childcare_token');
        if (token) {
          try {
            await fetchCurrentUser();
          } catch {
            navigate('/login');
          }
        } else {
          navigate('/login');
        }
      };
      initAuth();
    }
  }, [requireAuth, isAuthenticated, authLoading, fetchCurrentUser, navigate]);

  useEffect(() => {
    const handleAuthLogout = () => {
      navigate('/login');
    };
    window.addEventListener('auth:logout', handleAuthLogout);
    return () => window.removeEventListener('auth:logout', handleAuthLogout);
  }, [navigate]);

  if (requireAuth && (authLoading || (!isAuthenticated && !localStorage.getItem('childcare_token')))) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#ECFDF5] via-white to-[#EFF6FF] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4CAF82] to-[#3DA072] flex items-center justify-center shadow-xl shadow-[#4CAF82]/20 animate-pulse">
            <svg className="w-8 h-8 text-white animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="32" strokeDashoffset="8" />
            </svg>
          </div>
          <p className="text-gray-500 text-sm">正在加载...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('min-h-screen bg-gradient-to-br from-[#FFF9F2] via-white to-[#F0FDF4]', className)}>
      {showSidebar && (
        <Sidebar items={sidebarItems} logo={sidebarLogo} />
      )}

      {showTopbar && (
        <Topbar
          title={title}
          subtitle={subtitle}
          breadcrumbs={breadcrumbs}
          actions={actions}
          showClassSelector={showClassSelector}
        />
      )}

      <main
        className={cn(
          'relative transition-all duration-250',
          showTopbar && 'pt-16',
          showSidebar && (collapsed ? 'ml-[72px]' : 'ml-[248px]'),
          contentClassName
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="p-6 lg:p-8 min-h-[calc(100vh-4rem)]"
        >
          {children}
        </motion.div>
      </main>

      {isLoading && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-white/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 bg-white rounded-2xl shadow-xl shadow-gray-200/50 px-8 py-6">
            <div className="w-12 h-12 rounded-full border-4 border-[#4CAF82]/20 border-t-[#4CAF82] animate-spin" />
            <p className="text-sm font-medium text-gray-600">{loadingText}</p>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default AppShell;
