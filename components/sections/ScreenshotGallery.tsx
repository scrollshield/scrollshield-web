'use client';

import React, { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PhoneMockup, ScreenState } from '@/components/ui/PhoneMockup';
import { Smartphone, Shield, Sparkles, BarChart3, AppWindow } from 'lucide-react';

export function ScreenshotGallerySection() {
  const [selectedScreen, setSelectedScreen] = useState<ScreenState>('home');

  const screens: { id: ScreenState; title: string; desc: string; icon: any }[] = [
    { id: 'home', title: 'Dashboard', desc: 'Active protection status, today’s scroll count, and protected app switches.', icon: Smartphone },
    { id: 'counter', title: 'Floating Counter', desc: 'Live scroll count badge floating quietly over protected feeds.', icon: Shield },
    { id: 'perspective', title: 'Perspective Check', desc: 'Mindful interruption card offering break or continue options.', icon: Sparkles },
    { id: 'insights', title: 'Insights & Charts', desc: 'On-device statistics for 7-day scroll trends and per-app usage.', icon: BarChart3 },
    { id: 'widget', title: 'Home Widget', desc: 'Native Android Shield Bar widget for your home screen.', icon: AppWindow },
  ];

  return (
    <section className="py-20 md:py-28 bg-bg-primary relative border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          eyebrow="App Surfaces"
          title="Product Surface Showcase"
          description="Explore the main screens and surfaces built into ScrollShield for Android."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Screen Tabs List */}
          <div className="lg:col-span-5 space-y-3">
            {screens.map((s, idx) => {
              const active = selectedScreen === s.id;
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedScreen(s.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
                    active
                      ? 'bg-surface-raised border-sage/60 text-text-primary shadow-card-elevated'
                      : 'card-surface text-text-secondary hover:bg-surface-secondary hover:border-sage/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-sage/15 border-sage/40 text-sage'
                          : 'bg-surface-secondary border-white/[0.08] text-text-muted'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-text-primary">{s.title}</h3>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      active
                        ? 'text-sage bg-sage/10 border-sage/30'
                        : 'text-text-muted bg-bg-primary/50 border-white/[0.06]'
                    }`}>
                      {active ? 'Active Preview' : `0${idx + 1}`}
                    </span>
                  </div>
                  <p className="text-xs mt-2 text-text-secondary leading-relaxed pl-12">
                    {s.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Phone Screen Preview */}
          <div className="lg:col-span-7 flex justify-center">
            <PhoneMockup initialScreen={selectedScreen} showControls={false} />
          </div>

        </div>

      </div>
    </section>
  );
}
