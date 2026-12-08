import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PhoneMockup } from '@/components/ui/PhoneMockup';
import { Shield, Eye, Sliders } from 'lucide-react';

export function FloatingCounterSection() {
  return (
    <section className="py-20 md:py-28 bg-bg-tertiary relative border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block px-3.5 py-1 text-xs font-mono text-sage bg-sage/10 rounded-full border border-sage/20 uppercase tracking-wider">
              Real-Time Visual Overlay
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text-primary leading-[1.12]">
              See the scroll <br />
              <span className="text-gradient-brand">before it disappears.</span>
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              The optional floating counter displays your active protected app&apos;s forward-scroll count in real time as a subtle floating shield badge on screen.
            </p>

            <div className="space-y-3 pt-2">
              {[
                {
                  title: '100% User-Controlled',
                  desc: 'Turn it on or off anytime with a single toggle in settings.',
                  tag: 'Optional Toggle',
                  icon: Sliders,
                  tone: 'text-sage',
                },
                {
                  title: 'Active in Protected Apps Only',
                  desc: 'Only appears when you open apps you explicitly chose to protect.',
                  tag: 'App-Scoped',
                  icon: Shield,
                  tone: 'text-sand',
                },
                {
                  title: 'Non-Intrusive Design',
                  desc: 'Compact translucent pill that stays quietly out of the way of post content.',
                  tag: 'Low Friction',
                  icon: Eye,
                  tone: 'text-sage',
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="card-surface p-4 flex items-start justify-between gap-4 hover:border-sage/35 transition-colors">
                    <div className="flex items-start gap-3.5">
                      <div className={`w-9 h-9 rounded-xl bg-surface-secondary border border-white/[0.08] flex items-center justify-center ${item.tone} shrink-0 mt-0.5`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-text-primary">{item.title}</h4>
                        <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block text-[10px] font-mono text-text-muted bg-bg-primary/60 px-2 py-0.5 rounded-md border border-white/[0.06] shrink-0">
                      {item.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <PhoneMockup initialScreen="counter" showControls={false} />
          </div>

        </div>

      </div>
    </section>
  );
}
