'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getPrefersReducedMotion } from '@/lib/motion';
import {
  BookOpen,
  Briefcase,
  Heart,
  Activity,
  Compass,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface GuardianCardItem {
  id: string;
  category: string;
  shortLabel: string;
  title: string;
  description: string;
  promptPreview: string;
  icon: React.ComponentType<{ className?: string }>;
  modeBadge: string;
  milestoneTag: string;
  windowTag: string;
  toneTag: string;
  primaryAction: string;
  secondaryAction: string;
  progressPercent: number;
  accentHex: string;
  ambientGlow: string;
  borderAccent: string;
  iconTone: string;
  badgeTone: string;
  buttonTone: string;
  barGradient: string;
}

const GUARDIAN_CARDS: GuardianCardItem[] = [
  {
    id: 'skills',
    category: 'STUDENT & SKILLS',
    shortLabel: '01 • Study',
    title: 'Protect Learning & Focus Windows',
    description:
      'Reminders tailored for exam prep, reading comprehension, and continuous skill building.',
    promptPreview:
      '“25 scrolls reached. Would returning to your study session feel better than the next 10 clips?”',
    icon: BookOpen,
    modeBadge: 'Focus Profile • Study',
    milestoneTag: '25 Scrolls',
    windowTag: 'Study & Exam Blocks',
    toneTag: 'Constructive Nudge',
    primaryAction: 'Return to Study Session',
    secondaryAction: '+5 Scrolls',
    progressPercent: 52,
    accentHex: '#91A989',
    ambientGlow:
      'radial-gradient(circle at 18% 0%, rgba(145, 169, 137, 0.22) 0%, rgba(23, 22, 17, 0) 65%)',
    borderAccent: 'border-sage/40',
    iconTone: 'text-sage border-sage/40 bg-sage/15 shadow-glow-sage',
    badgeTone: 'text-sage border-sage/35 bg-sage/10',
    buttonTone: 'bg-sage/20 border-sage/45 text-sage',
    barGradient: 'from-sage to-sand',
  },
  {
    id: 'career',
    category: 'CAREER & PROJECTS',
    shortLabel: '02 • Deep Work',
    title: 'Preserve Deep Work & Flow States',
    description:
      'Keep momentum on building products, coding, design, and strategic business goals.',
    promptPreview:
      '“40 forward gestures in this feed. Ready to step back into your active project window?”',
    icon: Briefcase,
    modeBadge: 'Focus Profile • Deep Work',
    milestoneTag: '40 Gestures',
    windowTag: 'Sprint & Build Hours',
    toneTag: 'Flow Preservation',
    primaryAction: 'Resume Active Project',
    secondaryAction: 'Pause 2m',
    progressPercent: 68,
    accentHex: '#689CD2',
    ambientGlow:
      'radial-gradient(circle at 18% 0%, rgba(104, 156, 210, 0.22) 0%, rgba(23, 22, 17, 0) 65%)',
    borderAccent: 'border-electric-brand/40',
    iconTone: 'text-electric-brand border-electric-brand/40 bg-electric-brand/15',
    badgeTone: 'text-electric-brand border-electric-brand/35 bg-electric-brand/10',
    buttonTone: 'bg-electric-brand/20 border-electric-brand/45 text-electric-brand',
    barGradient: 'from-electric-brand to-sage',
  },
  {
    id: 'family',
    category: 'FAMILY & PRESENCE',
    shortLabel: '03 • Presence',
    title: 'Be Present for Loved Ones',
    description:
      'Interrupt dinner-table and evening scrolling so shared offline moments remain uninterrupted.',
    promptPreview:
      '“Pause check: Is this feed worth trading away quiet time with the people around you?”',
    icon: Heart,
    modeBadge: 'Focus Profile • Presence',
    milestoneTag: '25 Scrolls',
    windowTag: 'Family & Evening Hours',
    toneTag: 'Mindful Presence',
    primaryAction: 'Lock Screen & Be Present',
    secondaryAction: 'Dismiss',
    progressPercent: 60,
    accentHex: '#D76259',
    ambientGlow:
      'radial-gradient(circle at 18% 0%, rgba(215, 98, 89, 0.20) 0%, rgba(23, 22, 17, 0) 65%)',
    borderAccent: 'border-coral-brand/40',
    iconTone: 'text-coral-brand border-coral-brand/40 bg-coral-brand/15',
    badgeTone: 'text-coral-brand border-coral-brand/35 bg-coral-brand/10',
    buttonTone: 'bg-coral-brand/20 border-coral-brand/45 text-coral-brand',
    barGradient: 'from-coral-brand to-sand',
  },
  {
    id: 'health',
    category: 'HEALTH & RESET',
    shortLabel: '04 • Wind-Down',
    title: 'Guard Rest & Evening Wind-Down',
    description:
      'Heightened evening check-ins that help you step away from high-tempo feeds before sleep.',
    promptPreview:
      '“Late-session milestone reached. Taking a 5-minute break now helps your eyes and mind wind down.”',
    icon: Activity,
    modeBadge: 'Focus Profile • Wind-Down',
    milestoneTag: '50 Scrolls',
    windowTag: 'Night & Pre-Sleep',
    toneTag: 'Restorative Calm',
    primaryAction: 'Start 5-Min Wind-Down',
    secondaryAction: 'Remind in 5m',
    progressPercent: 80,
    accentHex: '#E0C99E',
    ambientGlow:
      'radial-gradient(circle at 18% 0%, rgba(224, 201, 158, 0.22) 0%, rgba(23, 22, 17, 0) 65%)',
    borderAccent: 'border-sand/40',
    iconTone: 'text-sand border-sand/40 bg-sand/15 shadow-glow-sand',
    badgeTone: 'text-sand border-sand/35 bg-sand/10',
    buttonTone: 'bg-sand/20 border-sand/45 text-sand',
    barGradient: 'from-sand to-amber-brand',
  },
  {
    id: 'purpose',
    category: 'PURPOSE & LEARNING',
    shortLabel: '05 • Intentional',
    title: 'Align Feeds with Personal Priorities',
    description:
      'Transform automatic scroll loops into intentional check-ins aligned with what matters to you.',
    promptPreview:
      '“Watching someone else’s progress isn’t your progress. Choose your next 10 minutes intentionally.”',
    icon: Compass,
    modeBadge: 'Focus Profile • Intentional',
    milestoneTag: '75 Scrolls',
    windowTag: 'All Protected Feeds',
    toneTag: 'High-Clarity Reflection',
    primaryAction: 'Step Away Intentionally',
    secondaryAction: 'Continue Mindfully',
    progressPercent: 92,
    accentHex: '#8B7EC8',
    ambientGlow:
      'radial-gradient(circle at 18% 0%, rgba(139, 126, 200, 0.22) 0%, rgba(23, 22, 17, 0) 65%)',
    borderAccent: 'border-violet-brand/40',
    iconTone: 'text-violet-brand border-violet-brand/40 bg-violet-brand/15',
    badgeTone: 'text-violet-brand border-violet-brand/35 bg-violet-brand/10',
    buttonTone: 'bg-violet-brand/20 border-violet-brand/45 text-violet-brand',
    barGradient: 'from-violet-brand to-sage',
  },
];

export function StackedGuardianCards() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (getPrefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;

        ScrollTrigger.create({
          trigger: cardEl,
          start: 'top center+=80',
          end: 'bottom center',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        const nextCard = cardRefs.current[idx + 1];
        if (nextCard) {
          const innerSurface = cardEl.querySelector('.guardian-card-surface');
          if (innerSurface) {
            gsap.to(innerSurface, {
              scale: 0.965,
              y: -6,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top bottom-=120',
                end: 'top top+=140',
                scrub: 0.4,
              },
            });
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleJumpToCard = (index: number) => {
    setActiveIndex(index);
    const target = cardRefs.current[index];
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-bg-primary border-t border-surface-border relative overflow-clip"
    >
      {/* Subtle Ambient Section Backdrop */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-45" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-primary border border-sage/30 text-xs font-mono text-sage shadow-glow-sage">
            <Sparkles className="w-3.5 h-3.5 text-sage" />
            <span>Adaptive Age-Aware Guardian</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
            Personalized Protection for Every Life Stage.
          </h2>
          <p className="text-base text-text-secondary leading-relaxed">
            Choose a reminder tone that matches your priorities—from student study sessions to evening wind-down.
          </p>
        </div>

        {/* Interactive Profile Stage Selector Bar */}
        <div className="sticky top-[72px] z-30 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto py-2.5 px-3 rounded-2xl bg-[#11100C]/90 backdrop-blur-md border border-surface-border shadow-card-surface no-scrollbar">
          {GUARDIAN_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isCurrent = activeIndex === idx;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleJumpToCard(idx)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono transition-all shrink-0 border ${
                  isCurrent
                    ? `${card.badgeTone} font-bold shadow-sm`
                    : 'bg-surface-primary/80 border-surface-border/70 text-text-muted hover:text-text-primary hover:border-surface-border'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{card.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Stacked Sticky Cards Deck */}
        <div className="space-y-10 sm:space-y-14 pb-12">
          {GUARDIAN_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="sticky"
                style={{
                  top: `${132 + index * 14}px`,
                  zIndex: 10 + index,
                }}
              >
                {/* 100% Opaque Multi-Layered Card Container (Prevents Any Bleed-Through When Sliding Over Previous Cards) */}
                <div
                  className={`guardian-card-surface relative overflow-hidden rounded-3xl bg-[#161510] bg-gradient-to-br from-[#222019] via-[#171611] to-[#100F0B] border ${card.borderAccent} p-6 sm:p-8 md:p-10 shadow-[0_-16px_42px_-6px_rgba(0,0,0,0.95),0_24px_64px_-12px_rgba(0,0,0,0.92)] transition-colors duration-300 origin-top`}
                >
                  {/* Top Specular Edge Highlight */}
                  <div
                    className="absolute inset-x-0 top-0 h-px opacity-80 pointer-events-none"
                    style={{
                      background: `linear-gradient(90deg, transparent 5%, ${card.accentHex} 50%, transparent 95%)`,
                    }}
                  />

                  {/* Controlled Ambient Top Corner Radial Glow */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: card.ambientGlow }}
                  />

                  {/* Card Content Grid: Left Profile Info + Right On-Device Check-In Card UI */}
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                    {/* Left Column: Life-Stage Profile & Context */}
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                      <div className="space-y-5">
                        {/* Top Metadata Row */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${card.iconTone}`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <span className="text-xs font-mono font-bold uppercase tracking-widest text-text-primary block">
                                {card.category}
                              </span>
                              <span className="text-[11px] font-mono text-text-muted">
                                On-Device Prompt Style 0{index + 1}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`text-xs font-mono px-3.5 py-1.5 rounded-full border font-semibold ${card.badgeTone}`}
                          >
                            {card.modeBadge}
                          </span>
                        </div>

                        {/* Title & Description */}
                        <div className="space-y-2.5">
                          <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight leading-tight">
                            {card.title}
                          </h3>
                          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                            {card.description}
                          </p>
                        </div>
                      </div>

                      {/* Profile Telemetry Chips (Card-in-Card Micro Surfaces) */}
                      <div className="grid grid-cols-3 gap-2.5 pt-2">
                        <div className="rounded-xl bg-[#0D0C09] border border-surface-border/90 p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                            Trigger
                          </div>
                          <div className="text-xs sm:text-sm font-mono font-bold text-text-primary mt-0.5 truncate">
                            {card.milestoneTag}
                          </div>
                        </div>

                        <div className="rounded-xl bg-[#0D0C09] border border-surface-border/90 p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                            Window
                          </div>
                          <div className="text-xs sm:text-sm font-mono font-bold text-sand mt-0.5 truncate">
                            {card.windowTag}
                          </div>
                        </div>

                        <div className="rounded-xl bg-[#0D0C09] border border-surface-border/90 p-3">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                            Tone
                          </div>
                          <div className="text-xs sm:text-sm font-mono font-bold text-sage mt-0.5 truncate">
                            {card.toneTag}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Inner Card — Realistic On-Device Guardian Prompt Preview */}
                    <div className="lg:col-span-5 flex flex-col">
                      <div className="h-full rounded-2xl bg-[#0B0B08] border border-surface-border p-5 flex flex-col justify-between space-y-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_14px_34px_-8px_rgba(0,0,0,0.8)] relative overflow-hidden">
                        {/* Subtle Inner Card Top Accent Line */}
                        <div
                          className="absolute inset-x-0 top-0 h-0.5 opacity-75"
                          style={{
                            background: `linear-gradient(90deg, ${card.accentHex}, transparent)`,
                          }}
                        />

                        {/* Inner Card Header */}
                        <div className="flex items-center justify-between gap-2 border-b border-surface-border/70 pb-3">
                          <div className="flex items-center gap-2 min-w-0">
                            <div
                              className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${card.badgeTone}`}
                            >
                              <MessageSquareQuote className="w-3.5 h-3.5" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] font-mono uppercase tracking-wider text-sage font-semibold truncate">
                                Illustrative Check-In Prompt
                              </div>
                              <div className="text-[10px] font-mono text-text-muted truncate">
                                ScrollShield Guardian Overlay
                              </div>
                            </div>
                          </div>

                          <span className="px-2 py-0.5 rounded-md bg-surface-primary border border-surface-border text-[10px] font-mono text-text-secondary shrink-0">
                            {card.milestoneTag}
                          </span>
                        </div>

                        {/* Prompt Quote Box */}
                        <div className="rounded-xl bg-[#14130F] border border-surface-border/80 p-3.5 space-y-2.5 my-auto">
                          <p className="text-xs sm:text-sm text-text-primary italic leading-relaxed font-medium">
                            {card.promptPreview}
                          </p>

                          {/* Simulated Session Depth Progress Bar */}
                          <div className="space-y-1 pt-1">
                            <div className="flex items-center justify-between text-[9px] font-mono text-text-muted">
                              <span className="flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5 text-sage" />
                                <span>Session Depth Threshold</span>
                              </span>
                              <span className="text-text-secondary">{card.progressPercent}%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-bg-primary overflow-hidden border border-surface-border/60">
                              <div
                                className={`h-full rounded-full bg-gradient-to-r ${card.barGradient}`}
                                style={{ width: `${card.progressPercent}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Simulated On-Device Action Buttons Row */}
                        <div className="pt-1 flex items-center gap-2">
                          <div
                            className={`flex-1 py-2 px-3 rounded-xl border text-[11px] font-mono font-bold flex items-center justify-center gap-1.5 truncate ${card.buttonTone}`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{card.primaryAction}</span>
                          </div>
                          <div className="py-2 px-3 rounded-xl bg-surface-primary border border-surface-border text-[11px] font-mono text-text-muted shrink-0 flex items-center gap-1">
                            <span>{card.secondaryAction}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </div>
                        </div>
                      </div>
                    </div>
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
