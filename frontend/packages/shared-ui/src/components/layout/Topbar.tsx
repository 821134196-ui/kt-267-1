import React, { ReactNode, useState } from 'react';
import { useUIStore } from '../../store/ui';
import { useAuth } from '../../hooks/useAuth';
import { cn, formatDateTime } from '../../utils';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  Search,
  Moon,
  Sun,
  Settings,
  LogOut,
  User,
  ChevronDown,
  Menu,
  Sparkles,
} from 'lucide-react';
import Avatar from '../ui/Avatar';
import Dropdown, { DropdownItem } from '../ui/Dropdown';
import Select, { SelectItem } from '../ui/Select';
import { archiveApi } from '../../services/modules/archive';
import { useRequest } from '../../hooks/useApi';
import type { Class } from '../../types';

interface TopbarProps {
  title?: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; path?: string }>;
  actions?: ReactNode;
  className?: string;
  onMenuClick?: () => void;
  showClassSelector?: boolean;
}

const Topbar: React.FC<TopbarProps> = ({
  title,
  subtitle,
  breadcrumbs,
  actions,
  className,
  onMenuClick,
  showClassSelector = true,
}) => {
  const collapsed = useUIStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  const theme = useUIStore((state) => state.theme);
  const currentClassId = useUIStore((state) => state.currentClassId);
  const setCurrentClassId = useUIStore((state) => state.setCurrentClassId);
  const { user, logout, hasRole } = useAuth();

  const { data: classes } = useRequest<Class[]>(
    () => archiveApi.getAllClasses(),
    {
      ready: hasRole('TEACHER', 'PRINCIPAL'),
      onSuccess: (data) => {
        if (!currentClassId && data && data.length > 0) {
          setCurrentClassId(data[0].id);
        }
      },
    }
  );

  const userMenuItems: DropdownItem[] = [
    {
      key: 'profile',
      label: '个人中心',
      icon: <User className="w-4 h-4" />,
    },
    {
      key: 'settings',
      label: '系统设置',
      icon: <Settings className="w-4 h-4" />,
    },
    {
      key: 'divider',
      label: '',
      divider: true,
    },
    {
      key: 'logout',
      label: '退出登录',
      icon: <LogOut className="w-4 h-4" />,
      danger: true,
      onClick: () => logout(),
    },
  ];

  const notifications = [
    {
      id: 1,
      type: 'reminder',
      title: '用药提醒',
      message: '张小明小朋友 14:00 需要服用退烧药',
      time: new Date().toISOString(),
      unread: true,
    },
    {
      id: 2,
      type: 'incident',
      title: '异常上报',
      message: '李小红体温异常 38.2℃，已通知家长',
      time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      unread: true,
    },
    {
      id: 3,
      type: 'leave',
      title: '请假申请',
      message: '王大伟家长提交了明日请假申请',
      time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      unread: false,
    },
  ];

  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-gray-100',
        'transition-all duration-250',
        className
      )}
      style={{ left: collapsed ? 72 : 248 }}
    >
      <div className="h-full px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <button
            onClick={onMenuClick ?? toggleSidebar}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors flex-shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          {title && (
            <div className="min-w-0">
              {breadcrumbs && breadcrumbs.length > 0 && (
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-0.5">
                  {breadcrumbs.map((crumb, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <span>/</span>}
                      <span className={i === breadcrumbs.length - 1 ? 'text-gray-600' : ''}>
                        {crumb.label}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              )}
              <h1 className="text-lg font-semibold text-gray-800 truncate flex items-center gap-2">
                {title}
                {subtitle && (
                  <span className="text-sm font-normal text-gray-400">{subtitle}</span>
                )}
              </h1>
            </div>
          )}

          <div className="flex-1 max-w-md ml-8">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索孩子、记录、公告..."
                className="w-full h-10 pl-10 pr-4 rounded-xl bg-gray-50 border border-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:bg-white focus:border-[#4CAF82]/30 focus:ring-2 focus:ring-[#4CAF82]/10 outline-none transition-all"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[10px] text-gray-400 bg-white px-1.5 py-0.5 rounded-md border border-gray-200">
                ⌘K
              </div>
            </div>
          </div>

          {showClassSelector && (hasRole('TEACHER', 'PRINCIPAL')) && classes && (
            <div className="w-48 flex-shrink-0">
              <Select
                value={currentClassId ?? ''}
                onChange={setCurrentClassId}
                size="sm"
              >
                {classes.map((cls) => (
                  <SelectItem key={cls.id} value={cls.id}>
                    {cls.name}
                    {cls.capacity !== undefined && (
                      <span className="text-gray-400 ml-1">({cls.capacity}人)</span>
                    )}
                  </SelectItem>
                ))}
              </Select>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {actions}

          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF6B9D] ring-2 ring-white" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden z-50"
                >
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#FF9F43]" />
                      通知中心
                    </h3>
                    <span className="text-xs text-[#4CAF82] font-medium cursor-pointer hover:underline">
                      全部已读
                    </span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={cn(
                          'px-5 py-3.5 border-b border-gray-50 hover:bg-gray-50/50 cursor-pointer transition-colors',
                          n.unread && 'bg-[#4CAF82]/3'
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              {n.unread && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF82] flex-shrink-0" />
                              )}
                              <h4 className="text-sm font-medium text-gray-800">{n.title}</h4>
                            </div>
                            <p className="text-xs text-gray-500 line-clamp-2">{n.message}</p>
                            <p className="text-xs text-gray-400 mt-1.5">
                              {formatDateTime(n.time)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-5 py-3 border-t border-gray-100">
                    <button className="w-full text-sm text-[#4CAF82] font-medium hover:text-[#3DA072] transition-colors">
                      查看全部通知
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Dropdown
            items={userMenuItems}
            trigger={
              <div className="flex items-center gap-3 pl-2 pr-3 py-1.5 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors">
                <Avatar src={user?.avatar} name={user?.username} size="sm" />
                <div className="hidden lg:block min-w-0">
                  <div className="text-sm font-medium text-gray-700 truncate">
                    {user?.username}
                  </div>
                  <div className="text-xs text-gray-400 truncate">
                    {user?.role === 'PRINCIPAL'
                      ? '园长'
                      : user?.role === 'TEACHER'
                      ? '教师'
                      : '家长'}
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 hidden lg:block" />
              </div>
            }
          />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
