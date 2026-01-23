
import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex items-center text-[11px] text-gray-500 mb-6 px-4">
      <button
        onClick={items[0]?.onClick}
        className="flex items-center gap-1 hover:text-brand-blue transition-colors"
      >
        <Home size={14} />
        <span className="font-medium">Accueil</span>
      </button>

      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={14} className="mx-2 text-gray-400" />
          {index === items.length - 1 ? (
            <span className="font-bold text-brand-blue">{item.label}</span>
          ) : (
            <button
              onClick={item.onClick}
              className="font-medium hover:text-brand-blue transition-colors"
            >
              {item.label}
            </button>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
