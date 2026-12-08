import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GraduationCap, Briefcase, Heart, ShieldAlert, Compass, Activity, MessageSquareQuote } from 'lucide-react';

export function AgeAwareGuardianSection() {
  const cards = [
    {
      category: 'STUDENT & SKILLS',
      badge: 'Focus Profile • Study',
      quote: '“25 scrolls reached. Would returning to your study session feel better than the next 10 clips?”',
      desc: 'Reminders tailored for exam prep, reading comprehension, and continuous skill building.',
      icon: GraduationCap,
      accentBorder: 'border-sage/35',
      iconTone: 'text-sage border-sage/35 bg-sage/15',
      badgeTone: 'text-sage bg-sage/10 border-sage/30',
    },
    {
      category: 'CAREER & PROJECTS',
      badge: 'Focus Profile • Deep Work',
      quote: '“40 forward gestures in this feed. Ready to step back into your active project window?”',
      desc: 'Keep momentum on building products, coding, design, and strategic business goals.',
      icon: Briefcase,
      accentBorder: 'border-electric-brand/35',
      iconTone: 'text-electric-brand border-electric-brand/35 bg-electric-brand/15',
      badgeTone: 'text-electric-brand bg-electric-brand/10 border-electric-brand/30',
    },
    {
      category: 'FAMILY & PRESENCE',
      badge: 'Focus Profile • Presence',
      quote: '“Pause check: Is this feed worth trading away quiet time with the people around you?”',
      desc: 'Interrupt dinner-table and evening scrolling so shared offline moments remain uninterrupted.',
      icon: Heart,
      accentBorder: 'border-coral-brand/35',
      iconTone: 'text-coral-brand border-coral-brand/35 bg-coral-brand/15',
      badgeTone: 'text-coral-brand bg-coral-brand/10 border-coral-brand/30',
    },
    {
      category: 'HEALTH & RESET',
      badge: 'Focus Profile • Wind-Down',
      quote: '“Late-session milestone reached. Taking a 5-minute break now helps your eyes and mind wind down.”',
      desc: 'Heightened evening check-ins that help you step away from high-tempo feeds before sleep.',
      icon: Activity,
      accentBorder: 'border-sand/35',
      iconTone: 'text-sand border-sand/35 bg-sand/15',
      badgeTone: 'text-sand bg-sand/10 border-sand/30',
    },
    {
      category: 'PURPOSE & LEARNING',
      badge: 'Focus Profile • Intentional',
      quote: '“Watching someone else’s progress isn’t your progress. Choose your next 10 minutes intentionally.”',
      desc: 'Transform automatic scroll loops into intentional check-ins aligned with what matters to you.',
      icon: Compass,
      accentBorder: 'border-violet-brand/35',
      iconTone: 'text-violet-brand border-violet-brand/35 bg-violet-brand/15',
      badgeTone: 'text-violet-brand bg-violet-brand/10 border-violet-brand/30',
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-bg-primary relative border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Personalized Awareness"
          title="A Guardian that adapts to you."
          description="Choose the style of reminders that feels relevant to your lifestyle, age range, and daily priorities."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className={`relative overflow-hidden bg-[#161510] bg-gradient-to-br from-[#211F19] via-[#171611] to-[#11100C] p-6 rounded-3xl border ${card.accentBorder} shadow-card-elevated flex flex-col justify-between space-y-5`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${card.iconTone}`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border font-semibold ${card.badgeTone}`}>
                      {card.badge}
                    </span>
                  </div>

                  <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-text-muted">
                      {card.category} • 0{idx + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mt-1.5">
                      {card.desc}
                    </p>
                  </div>
                </div>

                {/* Inner Card-in-Card Prompt Surface */}
                <div className="rounded-2xl bg-[#0B0B08] border border-surface-border p-4 space-y-2 shadow-inner">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-sage">
                    <MessageSquareQuote className="w-3.5 h-3.5 text-sage shrink-0" />
                    <span>Illustrative Check-In Prompt</span>
                  </div>
                  <p className="text-xs text-text-primary italic leading-relaxed">
                    {card.quote}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on Intense/Horror Interventions */}
        <div className="mt-12 bg-[#161510] p-5 rounded-2xl border border-surface-border max-w-3xl mx-auto flex items-start gap-4 shadow-card-surface">
          <ShieldAlert className="w-5 h-5 text-amber-brand shrink-0 mt-0.5" />
          <div className="text-xs text-text-secondary leading-relaxed">
            <strong className="text-text-primary">Optional Interruption Preferences:</strong> Eligible users can optionally configure higher-intensity check-in styles in app settings. Intense check-ins are strictly user-controlled, off by default, and never forced.
          </div>
        </div>
      </div>
    </section>
  );
}
