'use client';

import { InputType } from '@/lib/slides/types';

interface InputMethodTabsProps {
  activeTab: InputType;
  onChange: (tab: InputType) => void;
}

export function InputMethodTabs({ activeTab, onChange }: InputMethodTabsProps) {
  const tabs: { id: InputType; label: string; icon: string }[] = [
    { id: 'text', label: 'Topic Notes', icon: '📝' },
    { id: 'url', label: 'URL', icon: '🔗' },
    { id: 'both', label: 'Both', icon: '📝+🔗' },
  ];

  return (
    <div className="flex p-1 bg-[#F7F9FC] rounded-xl">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`
            flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg
            text-sm font-medium transition-all duration-200
            ${activeTab === tab.id
              ? 'bg-white text-[#121A2E] shadow-sm'
              : 'text-[#94A3B8] hover:text-[#334155]'
            }
          `}
        >
          <span>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
