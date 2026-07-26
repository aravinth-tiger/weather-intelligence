import React from 'react';
import { PlanningTip } from '../types/weather';
import { Sparkles, Activity, Shirt, ShieldCheck, Info } from 'lucide-react';

interface RecommendationsPanelProps {
  tips: PlanningTip[];
}

export const RecommendationsPanel: React.FC<RecommendationsPanelProps> = ({ tips }) => {
  const getCategoryIcon = (category: PlanningTip['category']) => {
    switch (category) {
      case 'Activity':
        return <Activity className="w-3.5 h-3.5 text-sky-600" />;
      case 'Apparel':
        return <Shirt className="w-3.5 h-3.5 text-amber-600" />;
      case 'Safety':
        return <ShieldCheck className="w-3.5 h-3.5 text-rose-600" />;
      default:
        return <Info className="w-3.5 h-3.5 text-slate-600" />;
    }
  };

  const getVariantStyles = (variant: PlanningTip['variant']) => {
    switch (variant) {
      case 'sky':
        return 'bg-sky-50/80 border-sky-100 text-sky-900 header-sky';
      case 'amber':
        return 'bg-amber-50/80 border-amber-100 text-amber-900 header-amber';
      case 'rose':
        return 'bg-rose-50/80 border-rose-100 text-rose-900 header-rose';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-900 header-slate';
    }
  };

  const getCategoryHeaderStyle = (variant: PlanningTip['variant']) => {
    switch (variant) {
      case 'sky':
        return 'text-sky-700';
      case 'amber':
        return 'text-amber-700';
      case 'rose':
        return 'text-rose-700';
      default:
        return 'text-slate-700';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-sky-500" />
          Planning Tips & Intelligence
        </h3>
        <span className="text-[11px] font-medium text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
          Auto-generated
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tips.map((tip) => (
          <div
            key={tip.id}
            className={`border p-4 rounded-2xl flex flex-col justify-between transition-all duration-200 hover:shadow-xs ${getVariantStyles(
              tip.variant
            )}`}
          >
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                {getCategoryIcon(tip.category)}
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${getCategoryHeaderStyle(
                    tip.variant
                  )}`}
                >
                  {tip.category} · {tip.title}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed font-normal opacity-90">
                {tip.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
