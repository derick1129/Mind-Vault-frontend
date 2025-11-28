import React from 'react';
import { Twitter, Youtube, FileText, Link as LinkIcon, Hash } from 'lucide-react';
import { CONTENT_TYPES } from '../types';
import type { ContentType } from '../types';

interface SidebarProps {
  activeFilter: ContentType | 'all';
  onSelectFilter: (filter: ContentType | 'all') => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeFilter, onSelectFilter, isOpen, onClose }) => {
  const menuItems: { icon: React.ElementType; label: string; type: ContentType | 'all' }[] = [
    { icon: Twitter, label: 'Tweets', type: CONTENT_TYPES.Twitter },
    { icon: Youtube, label: 'Videos', type: CONTENT_TYPES.Youtube },
    { icon: FileText, label: 'Documents', type: CONTENT_TYPES.Document },
    { icon: LinkIcon, label: 'Links', type: CONTENT_TYPES.Link },
    { icon: Hash, label: 'Tags', type: 'all' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`fixed z-40 left-0 top-0 h-full w-72 bg-white border-r border-gray-100 transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="h-full flex flex-col">
          <div className="px-6 py-6">
            <h3 className="text-lg font-semibold text-gray-900">Mind Vault</h3>
          </div>

          <nav className="flex-1 px-6 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeFilter === item.type;
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    onSelectFilter(item.type);
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm group ${
                    active
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-colors ${active ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="px-6 py-4 border-t border-gray-100">
            <div className="text-xs text-gray-400">v1.0 • Mind Vault</div>
          </div>
        </div>
      </aside>
    </>
  );
};