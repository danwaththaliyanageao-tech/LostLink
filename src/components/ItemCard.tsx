import React, { useState } from 'react';
import { ItemReport } from '../types';
import { MapPin, Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ItemCardProps {
  item: ItemReport;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const { navigate } = useApp();
  const [imageError, setImageError] = useState(false);

  const isLost = item.type === 'lost';

  return (
    <div className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-all duration-200 shadow-xs hover:shadow-md flex flex-col overflow-hidden group">
      {/* Top Banner / Type Strip */}
      <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
        {/* Type Badge */}
        <div className="absolute top-3 left-3 z-10">
          {isLost ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold tracking-wider rounded-md uppercase bg-rose-600 text-white shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              LOST
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold tracking-wider rounded-md uppercase bg-emerald-600 text-white shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              FOUND
            </span>
          )}
        </div>

        {/* Demo Tag */}
        <div className="absolute top-3 right-3 z-10">
          <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-slate-900/80 text-slate-200 backdrop-blur-xs">
            DEMO DATA
          </span>
        </div>

        {/* Image or Resilient Fallback */}
        {item.imageUrl && !imageError ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 text-center">
            <Tag className="w-8 h-8 mb-1 stroke-1" />
            <span className="text-xs font-medium text-slate-500">{item.category}</span>
            <span className="text-[11px] text-slate-400">Photo verification in private chat</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata: Unboxed Text with Separators */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1.5">
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.district}</span>
          </div>

          <h3 className="font-semibold text-slate-900 text-base leading-snug line-clamp-1 mb-2 group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>

          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
            {item.description}
          </p>
        </div>

        {/* Location & Time Info */}
        <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{item.generalLocation}</span>
          </div>
          <div className="flex items-center justify-between text-slate-500 text-[11px]">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3 h-3 text-slate-400" />
              {item.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-slate-400" />
              {item.approxTime}
            </span>
          </div>

          {/* Action button */}
          <button
            onClick={() => navigate(`/item/${item.id}`)}
            className="w-full mt-3 py-2 px-3 text-xs font-semibold rounded-lg border border-slate-200 hover:border-slate-900 bg-white hover:bg-slate-900 hover:text-white transition-colors flex items-center justify-center gap-1.5"
          >
            <span>VIEW DETAILS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
