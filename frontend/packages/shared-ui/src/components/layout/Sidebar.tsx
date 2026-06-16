import React, { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { useUIStore } from '../../store/ui';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../utils';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  ClipboardList,
  HeartPulse,
  Bell,
  Image,
  Users,
  Building2,
  FolderArchive,
  UserCog,
  Megaphone,
  FileCheck,
  BarChart3,
  Shield,
  Home,
  CalendarDays,
  MessageSquare,
  FileText,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { Role } from '../../types';

export interface NavItem {
  key: string;
  label: string;
  icon: ReactNode;
  path?: string;
  children?: NavItem[];
  roles?: Role[];
  badge?: number | string;
}

export const teacherNavItems: NavItem[] = [
  {
    key: 'dashboard',
    label: '工作台',
    icon: <LayoutDashboard className="w-5 h-5" />,
    path: '/dashboard',
    roles: ['TEACHER'],
  },
  {
    key: 'records',
    label: '照护记录',
    icon: <ClipboardList className="w-5 h-5" />,
    path: '/records',
    roles: ['TEACHER'],
  },
  {
    key: 'health-check',
    label: '晨午检',
    icon: <HeartPulse className="w-5 h-5" />,
    path: '/health-check',
    roles: ['TEACHER'],
  },
  {
    key: 'reminders',
    label: '健康提醒',
    icon: <Bell className="w-5 h-5" />,
    path: '/reminders',
    roles: ['TEACHER'],
  },
  {
    key: 'album',
    label: '家园相册',
    icon: <Image className="w-5 h-5" />,
    path: '/album',
    roles: ['TEACHER'],
  },
  {
    key: 'children',
    label: '婴幼儿名册',
    icon: <Users className="w-5 h-5" />,
    path: '/children',
    roles: ['TEACHER'],
  },
];

export const principalNavItems: NavItem[] = [
  {
    key: 'dashboard',
    label: '运营看板',
    icon: <BarChart3 className="w-5 h-5" />,
    path: '/dashboard',
    roles: ['PRINCIPAL'],
  },
  {
    key: 'organization',
    label: '园所管理',
    icon: <Building2 className="w-5 h-5" />,
    path: '/organization',
    roles: ['PRINCIPAL'],
  },
  {
    key: 'archives',
    label: '档案管理',
    icon: <FolderArchive className="w-5 h-5" />,
    roles: ['PRINCIPAL'],
    children: [
      {
        key: 'children-archives',
        label: '婴幼儿档案',
        icon: <Users className="w-4 h-4" />,
        path: '/archives/children',
      },
      {
        key: 'teachers-archives',
        label: '教师档案',
        icon: <UserCog className="w-4 h-4" />,
        path: '/archives/teachers',
      },
    ],
  },
  {
    key: 'announcements',
    label: '公告通知',
    icon: <Megaphone className="w-5 h-5" />,
    path: '/announcements',
    roles: ['PRINCIPAL'],
  },
  {
    key: 'leave-approvals',
    label: '请假审批',
    icon: <FileCheck className="w-5 h-5" />,
    path: '/leave-approvals',
    roles: ['PRINCIPAL'],
  },
  {
    key: 'reports',
    label: '统计报表',
    icon: <FileText className="w-5 h-5" />,
    path: '/reports',
    roles: ['PRINCIPAL'],
  },
  {
    key: 'permissions',
    label: '权限配置',
    icon: <Shield className="w-5 h-5" />,
    path: '/permissions',
    roles: ['PRINCIPAL'],
  },
];

export const parentNavItems: NavItem[] = [
  {
    key: 'home',
    label: '今日概览',
    icon: <Home className="w-5 h-5" />,
    path: '/home',
    roles: ['PARENT'],
  },
  {
    key: 'daily-report',
    label: '日报详情',
    icon: <CalendarDays className="w-5 h-5" />,
    path: '/daily-report',
    roles: ['PARENT'],
  },
  {
    key: 'health',
    label: '健康档案',
    icon: <HeartPulse className="w-5 h-5" />,
    path: '/health',
    roles: ['PARENT'],
  },
  {
    key: 'album',
    label: '家园相册',
    icon: <Image className="w-5 h-5" />,
    path: '/album',
    roles: ['PARENT'],
  },
  {
    key: 'messages',
    label: '消息中心',
    icon: <MessageSquare className="w-5 h-5" />,
    path: '/messages',
    roles: ['PARENT'],
    badge: 3,
  },
  {
    key: 'leave',
    label: '请假接送',
    icon: <FileCheck className="w-5 h-5" />,
    path: '/leave',
    roles: ['PARENT'],
  },
  {
    key: 'surveys',
    label: '问卷调研',
    icon: <FileText className="w-5 h-5" />,
    path: '/surveys',
    roles: ['PARENT'],
  },
  {
    key: 'payment',
    label: '缴费占位',
    icon: <CreditCard className="w-5 h-5" />,
    path: '/payment',
    roles: ['PARENT'],
  },
];

interface SidebarProps {
  items?: NavItem[];
  logo?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  items,
  logo,
  footer,
  className,
}) => {
  const collapsed = useUIStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const { user, hasRole } = useAuth();

  const navItems = items ?? (
    hasRole('PRINCIPAL')
      ? principalNavItems
      : hasRole('TEACHER')
      ? teacherNavItems
      : hasRole('PARENT')
      ? parentNavItems
      : []
  );

  const filteredItems = navItems.filter(
    (item) => !item.roles || item.roles.includes(user?.role ?? 'PARENT')
  );

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 248 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className={cn(
        'fixed left-0 top-0 h-screen z-40 flex flex-col',
        'bg-gradient-to-b from-white to-gray-50/50 border-r border-gray-100',
        'shadow-xl shadow-gray-200/20',
        className
      )}
    >
      <div className="h-16 flex items-center px-4 border-b border-gray-100 flex-shrink-0">
        {logo ?? (
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4CAF82] to-[#3DA072] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#4CAF82]/20">
              <Users className="w-5 h-5 text-white" />
            </div>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col"
              >
                <span className="font-bold text-gray-800 text-base whitespace-nowrap">
                  托育照护系统
                </span>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  Childcare Platform
                </span>
              </motion.div>
            )}
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {filteredItems.map((item) => (
            <SidebarNavItem
              key={item.key}
              item={item}
              collapsed={collapsed}
            />
          ))}
        </ul>
      </nav>

      <div className="flex-shrink-0 border-t border-gray-100 p-3">
        {footer ?? (
          <button
            onClick={toggleSidebar}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-2.5 rounded-xl',
              'text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors',
              collapsed && 'justify-center'
            )}
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm">收起菜单</span>
              </>
            )}
          </button>
        )}
      </div>
    </motion.aside>
  );
};

interface SidebarNavItemProps {
  item: NavItem;
  collapsed: boolean;
  depth?: number;
}

const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
  item,
  collapsed,
  depth = 0,
}) => {
  const [open, setOpen] = React.useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const content = (
    <div
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
        'group'
      )}
    >
      <span className={cn(
        'flex-shrink-0 flex items-center justify-center w-6 h-6',
        depth > 0 && 'w-4 h-4'
      )}>
        {item.icon}
      </span>
      {!collapsed && (
        <>
          <span className="flex-1 text-sm font-medium truncate">{item.label}</span>
          {item.badge !== undefined && (
            <span className="flex-shrink-0 min-w-[20px] h-5 px-1.5 rounded-full bg-[#FF6B9D] text-white text-xs font-medium flex items-center justify-center">
              {item.badge}
            </span>
          )}
          {hasChildren && (
            <ChevronRight
              className={cn(
                'w-4 h-4 flex-shrink-0 text-gray-400 transition-transform duration-200',
                open && 'rotate-90'
              )}
            />
          )}
        </>
      )}
    </div>
  );

  if (hasChildren) {
    return (
      <li>
        <div
          onClick={() => !collapsed && setOpen(!open)}
          className="cursor-pointer"
        >
          <div className="text-gray-500 hover:bg-gray-100 hover:text-gray-700">
            {content}
          </div>
        </div>
        {!collapsed && open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 ml-3 space-y-1 pl-3 border-l-2 border-gray-100"
          >
            {item.children!.map((child) => (
              <SidebarNavItem
                key={child.key}
                item={child}
                collapsed={collapsed}
                depth={depth + 1}
              />
            ))}
          </motion.ul>
        )}
      </li>
    );
  }

  if (item.path) {
    return (
      <li>
        <NavLink
          to={item.path}
          end={depth === 0}
          className={({ isActive }) =>
            isActive
              ? 'bg-gradient-to-r from-[#4CAF82] to-[#3DA072] text-white shadow-lg shadow-[#4CAF82]/20'
              : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
          }
          title={collapsed ? item.label : undefined}
        >
          {content}
        </NavLink>
      </li>
    );
  }

  return <li>{content}</li>;
};

export default Sidebar;
