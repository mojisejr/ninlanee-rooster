'use client';

import { useState } from 'react';
import { ChickenStatsGrid } from './chicken-stats-grid';
import { NavigationalPedigree } from './navigational-pedigree';
import { cn } from '@/lib/utils';
import { ScrollText, Activity, Sword, History } from 'lucide-react';

interface ChickenDetailViewProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chicken: any;
}

export function ChickenDetailView({ chicken }: ChickenDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'status' | 'training' | 'history'>('info');

  const tabs = [
    { id: 'info', label: 'ข้อมูล', icon: ScrollText },
    { id: 'status', label: 'สถานะ', icon: Activity },
    { id: 'training', label: 'ซ้อม', icon: Sword },
    { id: 'history', label: 'ประวัติ', icon: History },
  ] as const;

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="flex border-b border-white/10 mb-6 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                isActive 
                  ? "border-primary text-primary" 
                  : "border-transparent text-white/40 hover:text-white/70"
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px] animate-in fade-in slide-in-from-bottom-2 duration-300">
        
        {/* INFO TAB */}
        {activeTab === 'info' && (
          <div className="space-y-6">
            <ChickenStatsGrid 
              weight={chicken.weight}
              wingTag={chicken.wingTag}
              breedingFee={chicken.breedingFee}
              birthDate={chicken.birthDate}
            />
            
            <NavigationalPedigree sire={chicken.sire} dam={chicken.dam} />

            {/* Story */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2 pl-1">
                <span className="w-1 h-5 bg-primary rounded-full"/>
                เรื่องราว (Story)
              </h3>
              <p className="text-white/70 leading-relaxed text-sm">
                {chicken.description || 'ไม่มีข้อมูลเพิ่มเติม'}
              </p>
            </div>
          </div>
        )}

        {/* STATUS TAB */}
        {activeTab === 'status' && (
          <div className="flex flex-col items-center justify-center h-[300px] text-center space-y-4">
             <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                <Activity className="w-10 h-10 text-primary" />
             </div>
             <div>
               <h3 className="text-xl font-bold text-white">{chicken.operationalStatus || 'READY'}</h3>
               <p className="text-white/50 text-sm mt-1">Operational Status Overlay</p>
             </div>
          </div>
        )}

        {/* TRAINING TAB (Coming Soon) */}
        {activeTab === 'training' && (
           <div className="flex flex-col items-center justify-center h-[300px] text-center space-y-4 border border-dashed border-white/10 rounded-2xl bg-white/5">
             <div className="p-4 bg-white/5 rounded-full">
                <Sword className="w-8 h-8 text-white/20" />
             </div>
             <div>
               <h3 className="text-lg font-bold text-white/50">ประวัติการซ้อม</h3>
               <p className="text-xs text-primary mt-1 px-3 py-1 bg-primary/10 rounded-full inline-block">COMING SOON</p>
             </div>
           </div>
        )}

        {/* HISTORY TAB (Coming Soon) */}
        {activeTab === 'history' && (
           <div className="flex flex-col items-center justify-center h-[300px] text-center space-y-4 border border-dashed border-white/10 rounded-2xl bg-white/5">
             <div className="p-4 bg-white/5 rounded-full">
                <History className="w-8 h-8 text-white/20" />
             </div>
             <div>
               <h3 className="text-lg font-bold text-white/50">ประวัติการชน</h3>
               <p className="text-xs text-primary mt-1 px-3 py-1 bg-primary/10 rounded-full inline-block">COMING SOON</p>
             </div>
           </div>
        )}

      </div>
    </div>
  );
}
