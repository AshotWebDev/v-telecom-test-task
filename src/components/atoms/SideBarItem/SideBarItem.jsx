import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  LayoutDashboard, Calendar, Mail, MessageSquare, Kanban,
  Layers, FileText, BarChart3, Table, Smile, MapPin, UserCog, CopyX
} from 'lucide-react';
import { useSidebar } from '@/contexts/SidebarContext';

const icons = {
  LayoutDashboard, Calendar, Mail, MessageSquare, Kanban,
  Layers, FileText, BarChart3, Table, Smile, MapPin, UserCog, 
  CopyX
};

function SidebarItem({ item }) {
  const [isOpenSub, setIsOpenSub] = useState(item.active || false);
  const Icon = item.icon ? icons[item.icon] : null;
  const { isOpen, isMobile } = useSidebar();

  return (
    <li>
      {/* Main menu item */}
      <button
        onClick={() => item.subMenu && setIsOpenSub(!isOpenSub)}
        className={`
          w-full flex items-center ${!isMobile && isOpen ? 'justify-between' : 'justify-center'} px-3 py-2.5 rounded-lg text-sm font-medium
          transition-all cursor-pointer group
          ${item.active 
            ? 'bg-violet-600/20 text-white dark:bg-violet-600/30' 
            : 'text-slate-600 hover:text-black dark:text-slate-400 dark:hover:text-white'}
        `}
      >
        <div className="flex items-center gap-3">
          {Icon && <Icon className={`${!isMobile && isOpen ? 'w-4 h-4' : 'w-6 h-6'}`} />}
          {!isMobile && isOpen && <span>{item.label}</span>}
        </div>

        {!isMobile && isOpen && (
          <div className="flex items-center gap-2">
            {item.badge && (
              <span className={`
                px-2 py-0.5 text-xs font-bold rounded-full
                ${item.badgeColor === 'violet' ? 'bg-violet-500/20 text-violet-400 dark:bg-violet-500/30' :
                  item.badgeColor === 'red' ? 'bg-red-500/20 text-red-400 dark:bg-red-500/30' :
                  item.badgeColor === 'green' ? 'bg-emerald-500/20 text-emerald-400 dark:bg-emerald-500/30' :
                  item.badgeColor === 'yellow' ? 'bg-yellow-500/20 text-yellow-400 dark:bg-yellow-500/30' :
                  'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-300'}
              `}>
                {item.badge}
              </span>
            )}
            {item.subMenu && (
              <ChevronDown className={`w-4 h-4 transition-transform ${isOpenSub ? 'rotate-180' : ''}`} />
            )}
          </div>
        )}
      </button>

      {/* Submenu */}
      {item.subMenu && isOpenSub && !isMobile && isOpen  && (
        <ul className="mt-1 ml-10 space-y-1 border-l border-slate-300 dark:border-slate-700">
          {item.subMenu.map(sub => (
            <li key={sub.label}>
              <a
                href="#"
                className="flex items-center justify-between px-4 py-2 text-sm text-slate-700 hover:text-black dark:text-slate-400 dark:hover:text-white rounded-r-lg"
              >
                <span>{sub.label}</span>
                {sub.badge && (
                  <span className="px-2 py-0.5 text-xs bg-slate-200 dark:bg-slate-700 rounded-full">
                    {sub.badge}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default SidebarItem;
