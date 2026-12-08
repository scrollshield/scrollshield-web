import React from 'react';
import { Shield, Lock, EyeOff, Sliders, Cpu } from 'lucide-react';

export function TrustStrip() {
  const pillars = [
    { title: 'LOCAL-FIRST', description: 'Zero telemetry or backend upload', icon: Lock },
    { title: 'NO ACCOUNT REQUIRED', description: 'Immediate privacy out of the box', icon: EyeOff },
    { title: 'NO CONTENT READING', description: 'Monitors gestures, not your texts', icon: Shield },
    { title: 'USER-CONTROLLED', description: 'You decide protected apps and levels', icon: Sliders },
    { title: 'ANDROID NATIVE', description: 'Built for low battery & memory impact', icon: Cpu },
  ];

  return (
    <section className="bg-bg-secondary border-y border-surface-border py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="card-surface p-4 flex items-start sm:flex-col sm:items-center sm:text-center gap-3 sm:gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-surface-secondary border border-sage/30 flex items-center justify-center text-sage shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="text-xs font-mono font-bold text-text-primary tracking-wider">
                    {p.title}
                  </div>
                  <div className="text-xs text-text-muted leading-relaxed">
                    {p.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
