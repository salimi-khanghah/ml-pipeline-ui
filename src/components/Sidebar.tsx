import { Upload, Settings, Play, BarChart3, GitCompare, TrendingUp } from 'lucide-react';
import type { Page } from '../App';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navItems = [
  { id: 'upload' as Page, label: 'Data Upload', icon: Upload },
  { id: 'configure' as Page, label: 'Configure', icon: Settings },
  { id: 'train' as Page, label: 'Train', icon: Play },
  { id: 'results' as Page, label: 'Results', icon: BarChart3 },
  { id: 'compare' as Page, label: 'Compare', icon: GitCompare },
  { id: 'predict' as Page, label: 'Predict', icon: TrendingUp },
];

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside className="w-[250px] bg-[#1E3A5F] text-white flex-shrink-0">
      <div className="p-6">
        <h1 className="text-white mb-8">LASAGNE</h1>
        <p className="text-white/70 text-sm mb-8">ML Pipeline for Power Forecasting</p>
      </div>
      
      <nav className="px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                isActive 
                  ? 'bg-[#2E86AB] text-white' 
                  : 'text-white/80 hover:bg-white/10'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
