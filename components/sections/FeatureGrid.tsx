import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FEATURES_DATA } from '@/data/features';
import {
  Shield,
  Compass,
  Eye,
  Sparkles,
  Clock,
  Moon,
  Layers,
  LayoutGrid,
  BarChart3,
  Lock,
  UserCheck,
  Cpu,
} from 'lucide-react';

const iconMap: Record<string, any> = {
  Shield,
  Compass,
  Eye,
  Sparkles,
  Clock,
  Moon,
  Layers,
  LayoutGrid,
  BarChart3,
  Lock,
  UserCheck,
  Cpu,
};

export function FeatureGridSection() {
  return (
    <section className="py-20 md:py-28 bg-bg-secondary relative border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          eyebrow="Capability Overview"
          title="Designed for Attention Control"
          description="Every feature in ScrollShield is engineered to help you notice and interrupt mindless feed scrolling without intrusive tracking."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES_DATA.map((feat, idx) => {
            const Icon = iconMap[feat.iconName] || Shield;

            return (
              <div
                key={feat.id}
                className="card-interactive p-5 sm:p-6 flex flex-col justify-between gap-4 relative overflow-hidden group"
              >
                {/* Top specular highlight */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sage/30 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-surface-secondary border border-white/[0.08] flex items-center justify-center text-sage shadow-inner group-hover:border-sage/40 transition-colors">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-text-muted/60">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] font-mono text-sage bg-sage/10 px-2.5 py-0.5 rounded-full border border-sage/20 uppercase tracking-wider">
                      {feat.status}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-text-primary mb-1.5 tracking-tight group-hover:text-sage-light transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {feat.shortDescription}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
