'use client';

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getPrefersReducedMotion } from '@/lib/motion';
import {
  ShieldCheck,
  Play,
  Heart,
  MessageCircle,
  Share2,
  Music2,
  Sparkles,
  Bell,
  Radio,
  Compass,
  Eye,
  Clock,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FeedCardData {
  id: number;
  title: string;
  app: string;
  tag: string;
  metric: string;
  accentBorder: string;
  accentTopGlow: string;
  accentText: string;
  accentBadge: string;
  type: 'reels' | 'autoplay' | 'algorithm' | 'explore' | 'notifications' | 'livestream';
}

const FEED_CARDS: FeedCardData[] = [
  {
    id: 1,
    title: 'Infinite Video Feed',
    app: 'Shorts / Reels',
    tag: 'VERTICAL FEED',
    metric: 'Auto-Looping',
    accentBorder: 'border-sage/35',
    accentTopGlow: 'from-sage/20 via-[#181712] to-[#11100C]',
    accentText: 'text-sage',
    accentBadge: 'bg-sage/15 text-sage border-sage/30',
    type: 'reels',
  },
  {
    id: 2,
    title: 'Autoplay Next Video',
    app: 'Video Stream',
    tag: 'QUEUE ACTIVE',
    metric: '0s Pause Gap',
    accentBorder: 'border-electric-brand/35',
    accentTopGlow: 'from-electric-brand/20 via-[#181712] to-[#11100C]',
    accentText: 'text-electric-brand',
    accentBadge: 'bg-electric-brand/15 text-electric-brand border-electric-brand/30',
    type: 'autoplay',
  },
  {
    id: 3,
    title: 'Algorithm Recommendation',
    app: 'Social Feed',
    tag: 'RANKING MODEL',
    metric: 'Illustrative Curve',
    accentBorder: 'border-violet-brand/35',
    accentTopGlow: 'from-violet-brand/20 via-[#181712] to-[#11100C]',
    accentText: 'text-violet-brand',
    accentBadge: 'bg-violet-brand/15 text-violet-brand border-violet-brand/30',
    type: 'algorithm',
  },
  {
    id: 4,
    title: 'Endless Scroll Grid',
    app: 'Explore Page',
    tag: 'INFINITE GRID',
    metric: 'Continuous Fetch',
    accentBorder: 'border-sand/35',
    accentTopGlow: 'from-sand/20 via-[#181712] to-[#11100C]',
    accentText: 'text-sand',
    accentBadge: 'bg-sand/15 text-sand border-sand/30',
    type: 'explore',
  },
  {
    id: 5,
    title: 'Notification Trigger',
    app: 'Push Alert',
    tag: 'RE-ENGAGEMENT',
    metric: 'Stacked Alerts',
    accentBorder: 'border-coral-brand/35',
    accentTopGlow: 'from-coral-brand/20 via-[#181712] to-[#11100C]',
    accentText: 'text-coral-brand',
    accentBadge: 'bg-coral-brand/15 text-coral-brand border-coral-brand/30',
    type: 'notifications',
  },
  {
    id: 6,
    title: 'Auto-refresh Timeline',
    app: 'Live Stream',
    tag: 'LIVE STREAM',
    metric: 'Real-Time Sync',
    accentBorder: 'border-amber-brand/35',
    accentTopGlow: 'from-amber-brand/20 via-[#181712] to-[#11100C]',
    accentText: 'text-sand',
    accentBadge: 'bg-amber-brand/15 text-sand border-amber-brand/30',
    type: 'livestream',
  },
];

function RealisticCardViewport({ card }: { card: FeedCardData }) {
  switch (card.type) {
    case 'reels':
      return (
        <div
          className="relative h-60 rounded-2xl bg-[#0B0B08] border border-surface-border/80 overflow-hidden p-3.5 flex flex-col justify-between"
          aria-label="Illustrative short-form video player interface"
        >
          {/* Subtle Ambient Top Lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(145,169,137,0.16),transparent_65%)] pointer-events-none" />

          {/* Top Creator Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-full bg-surface-raised border border-sage/40 flex items-center justify-center text-[10px] font-mono font-bold text-sage shrink-0">
                MK
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-text-primary truncate">@motion.studio</div>
                <div className="text-[10px] font-mono text-text-muted truncate">Original Audio • Loop</div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-surface-primary/90 border border-surface-border text-[9px] font-mono text-sand shrink-0">
              0:14 / 0:15
            </span>
          </div>

          {/* Dominant Video Stage + Right Non-Overlapping Action Rail */}
          <div className="relative z-10 grid grid-cols-[1fr_auto] gap-3 items-end my-auto pt-2">
            {/* Video Frame Preview */}
            <div className="h-32 rounded-xl bg-gradient-to-br from-surface-secondary via-[#14130E] to-bg-primary border border-surface-border/70 p-3 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-bg-primary/80 border border-surface-border/80 text-[9px] font-mono text-sage">
                  <Play className="w-2.5 h-2.5 fill-sage text-sage" />
                  <span>Playing Clip</span>
                </span>
                <span className="text-[9px] font-mono text-text-muted">HD</span>
              </div>

              {/* Subtle 8-Bar Audio Waveform */}
              <div className="flex items-end gap-1 h-5">
                {[40, 75, 55, 90, 60, 80, 50, 65].map((h, idx) => (
                  <span
                    key={idx}
                    className="w-1 rounded-full bg-sage/70"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>

              <div className="text-[11px] font-medium text-text-primary truncate">
                Late-night creative workflow breakdown #reels
              </div>
            </div>

            {/* Right Action Rail */}
            <div className="flex flex-col items-center gap-2 bg-surface-primary/90 border border-surface-border/80 rounded-xl px-2 py-2.5">
              <div className="flex flex-col items-center">
                <Heart className="w-3.5 h-3.5 text-coral-brand fill-coral-brand/80" />
                <span className="text-[9px] font-mono text-text-secondary mt-0.5">24K</span>
              </div>
              <div className="flex flex-col items-center">
                <MessageCircle className="w-3.5 h-3.5 text-text-secondary" />
                <span className="text-[9px] font-mono text-text-secondary mt-0.5">840</span>
              </div>
              <div className="flex flex-col items-center">
                <Share2 className="w-3.5 h-3.5 text-sage" />
                <span className="text-[9px] font-mono text-text-secondary mt-0.5">3.1K</span>
              </div>
            </div>
          </div>

          {/* Bottom Scrubber & Audio Track */}
          <div className="relative z-10 space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-text-muted">
              <span className="flex items-center gap-1.5 text-text-secondary truncate">
                <Music2 className="w-3 h-3 text-sage shrink-0" />
                <span className="truncate">Ambient Synth — Continuous Feed</span>
              </span>
              <span className="text-sage shrink-0 ml-2">Auto-Next</span>
            </div>
            <div className="h-1 w-full bg-surface-border rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-gradient-to-r from-sage to-sand rounded-full" />
            </div>
          </div>
        </div>
      );

    case 'autoplay':
      return (
        <div
          className="relative h-60 rounded-2xl bg-[#0B0B08] border border-surface-border/80 overflow-hidden p-3.5 flex flex-col justify-between"
          aria-label="Illustrative autoplay video queue interface"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(104,156,210,0.14),transparent_65%)] pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-electric-brand" />
              <span>Up Next Queue</span>
            </span>
            <span className="px-2 py-0.5 rounded-md bg-electric-brand/10 border border-electric-brand/30 text-[9px] font-mono text-electric-brand font-semibold">
              Starting in 2s
            </span>
          </div>

          {/* Primary Up-Next Media Preview Card */}
          <div className="relative z-10 p-3 rounded-xl bg-surface-primary/95 border border-surface-border flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-xl bg-bg-secondary border border-surface-border flex items-center justify-center shrink-0">
              <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(53,50,41,0.8)" strokeWidth="2.5" />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#689CD2"
                  strokeWidth="2.5"
                  strokeDasharray="88"
                  strokeDashoffset="22"
                  strokeLinecap="round"
                />
              </svg>
              <Play className="w-3.5 h-3.5 text-text-primary fill-text-primary absolute" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-mono text-electric-brand">AUTOPLAY • NEXT VIDEO</div>
              <div className="text-xs font-bold text-text-primary truncate mt-0.5">
                Why Infinite Feeds Remove Stopping Cues
              </div>
              <div className="text-[10px] text-text-muted font-mono mt-0.5">Channel Preview • 14:20</div>
            </div>
          </div>

          {/* Aligned Queue List */}
          <div className="relative z-10 space-y-1.5">
            {[
              { idx: '02', title: 'Part 2: Attention Loops & Night Scrolling', dur: '09:15' },
              { idx: '03', title: 'Part 3: Designing Intentional Pauses', dur: '11:40' },
            ].map((q) => (
              <div
                key={q.idx}
                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-surface-primary/60 border border-surface-border/60 text-[10px]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-text-muted shrink-0">{q.idx}</span>
                  <span className="text-text-secondary truncate">{q.title}</span>
                </div>
                <span className="font-mono text-text-muted shrink-0 ml-2">{q.dur}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'algorithm':
      return (
        <div
          className="relative h-60 rounded-2xl bg-[#0B0B08] border border-surface-border/80 overflow-hidden p-3.5 flex flex-col justify-between"
          aria-label="Illustrative feed algorithm retention model"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(139,126,200,0.15),transparent_65%)] pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-violet-brand">
              <Sparkles className="w-3.5 h-3.5 text-violet-brand" />
              <span>FEED RANKING MODEL</span>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-surface-primary border border-surface-border text-[9px] font-mono text-text-muted">
              Illustrative
            </span>
          </div>

          {/* Believable Analytics Graph Panel */}
          <div className="relative z-10 p-3 rounded-xl bg-surface-primary/90 border border-surface-border space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-text-secondary">SESSION DEPTH CURVE</span>
              <span className="text-sand">High Continuity</span>
            </div>

            <svg className="w-full h-16 overflow-visible" viewBox="0 0 240 56" role="img" aria-label="Rising session depth curve">
              <defs>
                <linearGradient id="algoCurveLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#91A989" />
                  <stop offset="55%" stopColor="#8B7EC8" />
                  <stop offset="100%" stopColor="#E0C99E" />
                </linearGradient>
                <linearGradient id="algoCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(139,126,200,0.22)" />
                  <stop offset="100%" stopColor="rgba(139,126,200,0)" />
                </linearGradient>
              </defs>
              {/* Subtle Horizontal Reference Lines */}
              <line x1="0" y1="14" x2="240" y2="14" stroke="rgba(53,50,41,0.5)" strokeDasharray="3 3" strokeWidth="1" />
              <line x1="0" y1="36" x2="240" y2="36" stroke="rgba(53,50,41,0.5)" strokeDasharray="3 3" strokeWidth="1" />
              {/* Area & Curve */}
              <path
                d="M 0 46 Q 45 42, 80 28 T 160 18 T 240 8 L 240 54 L 0 54 Z"
                fill="url(#algoCurveFill)"
              />
              <path
                d="M 0 46 Q 45 42, 80 28 T 160 18 T 240 8"
                fill="none"
                stroke="url(#algoCurveLine)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="160" cy="18" r="3" fill="#8B7EC8" />
              <circle cx="220" cy="10" r="3.5" fill="#E0C99E" />
            </svg>

            {/* Axis Hints */}
            <div className="flex items-center justify-between text-[9px] font-mono text-text-muted pt-0.5 border-t border-surface-border/50">
              <span>0m (Intentional)</span>
              <span>15m (Habit Loop)</span>
              <span>30m+ (Autopilot)</span>
            </div>
          </div>

          {/* Tags Row */}
          <div className="relative z-10 flex items-center justify-between gap-1.5">
            {['#ForYouFeed', '#Personalized', '#NoStoppingCue'].map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-surface-primary/80 border border-surface-border/80 text-[9px] font-mono text-text-secondary truncate"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      );

    case 'explore':
      return (
        <div
          className="relative h-60 rounded-2xl bg-[#0B0B08] border border-surface-border/80 overflow-hidden p-3.5 flex flex-col justify-between"
          aria-label="Illustrative explore discovery grid interface"
        >
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] font-mono text-sand flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-sand" />
              <span>DISCOVERY GRID</span>
            </span>
            <span className="text-[9px] font-mono text-text-muted">Masonry 3×2</span>
          </div>

          {/* Clean 3x2 Media Thumbnail Grid */}
          <div className="relative z-10 grid grid-cols-3 gap-2 my-1">
            {[
              { views: '2.4M', label: 'REEL', tone: 'from-sage/20 to-surface-secondary border-surface-border' },
              { views: '890K', label: 'CLIP', tone: 'from-sand/20 to-surface-secondary border-surface-border' },
              { views: '4.1M', label: 'TREND', tone: 'from-violet-brand/20 to-surface-secondary border-surface-border' },
              { views: '610K', label: 'SHORT', tone: 'from-surface-raised to-bg-secondary border-surface-border' },
              { views: '1.9M', label: 'MIX', tone: 'from-electric-brand/20 to-surface-secondary border-surface-border' },
              { views: '3.2M', label: 'FEED', tone: 'from-amber-brand/20 to-surface-secondary border-surface-border' },
            ].map((tile, i) => (
              <div
                key={i}
                className={`h-16 rounded-xl bg-gradient-to-br ${tile.tone} border p-2 flex flex-col justify-between overflow-hidden`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-mono font-semibold text-text-secondary px-1.5 py-0.5 rounded bg-bg-primary/75">
                    {tile.label}
                  </span>
                  <Play className="w-2.5 h-2.5 text-text-muted fill-text-muted" />
                </div>
                <div className="flex items-center gap-1 text-[9px] font-mono text-text-primary">
                  <Eye className="w-2.5 h-2.5 text-sage shrink-0" />
                  <span className="truncate">{tile.views}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Secondary Loading Ticker */}
          <div className="relative z-10 flex items-center justify-between px-2.5 py-1 rounded-lg bg-surface-primary/80 border border-surface-border/70 text-[9px] font-mono text-text-muted">
            <span>Prefetching next batch of tiles...</span>
            <span className="text-sand font-semibold">∞</span>
          </div>
        </div>
      );

    case 'notifications':
      return (
        <div
          className="relative h-60 rounded-2xl bg-[#0B0B08] border border-surface-border/80 overflow-hidden p-3.5 flex flex-col justify-between"
          aria-label="Illustrative stacked push notifications interface"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(215,98,89,0.14),transparent_65%)] pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] font-mono text-coral-brand flex items-center gap-1.5 font-semibold">
              <Bell className="w-3.5 h-3.5 text-coral-brand" />
              <span>PUSH TRIGGERS</span>
            </span>
            <span className="px-2 py-0.5 rounded-md bg-coral-brand/15 border border-coral-brand/30 text-[9px] font-mono text-coral-brand">
              3 Unread
            </span>
          </div>

          {/* Realistic Stacked Notification Hierarchy */}
          <div className="relative z-10 space-y-2 my-auto">
            {[
              {
                initials: 'SR',
                app: 'Shorts & Reels',
                time: 'now',
                msg: 'New trending videos in your evening feed',
                tone: 'border-surface-border bg-surface-primary/95',
                badgeBg: 'bg-coral-brand/20 text-coral-brand border-coral-brand/30',
              },
              {
                initials: 'SF',
                app: 'Social Feed',
                time: '2m',
                msg: 'Creators you follow shared 6 new posts',
                tone: 'border-surface-border/80 bg-surface-primary/80',
                badgeBg: 'bg-sand/15 text-sand border-sand/30',
              },
              {
                initials: 'LS',
                app: 'Live Channels',
                time: '6m',
                msg: 'Recommended stream is starting now',
                tone: 'border-surface-border/60 bg-surface-secondary/60',
                badgeBg: 'bg-sage/15 text-sage border-sage/30',
              },
            ].map((notif, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-xl border ${notif.tone} flex items-start gap-2.5`}
              >
                <div
                  className={`w-7 h-7 rounded-lg border ${notif.badgeBg} flex items-center justify-center text-[9px] font-mono font-bold shrink-0 mt-0.5`}
                >
                  {notif.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold text-text-primary truncate">{notif.app}</span>
                    <span className="text-[9px] font-mono text-text-muted shrink-0">{notif.time}</span>
                  </div>
                  <p className="text-[10px] text-text-secondary truncate mt-0.5">{notif.msg}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-text-muted">
            <span>Re-engagement Hook Pattern</span>
            <span className="text-text-secondary">Simulated</span>
          </div>
        </div>
      );

    case 'livestream':
      return (
        <div
          className="relative h-60 rounded-2xl bg-[#0B0B08] border border-surface-border/80 overflow-hidden p-3.5 flex flex-col justify-between"
          aria-label="Illustrative live stream and auto-refreshing chat interface"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_80%,rgba(201,149,79,0.14),transparent_65%)] pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-coral-brand/15 border border-coral-brand/30 text-[9px] font-mono text-coral-brand font-bold">
              <Radio className="w-3 h-3" />
              <span>LIVE</span>
            </div>
            <span className="text-[10px] font-mono text-sand">
              18.4K watching
            </span>
          </div>

          {/* Believable Streaming Chat Interface */}
          <div className="relative z-10 space-y-2 my-auto bg-surface-primary/90 border border-surface-border rounded-xl p-2.5 overflow-hidden">
            <div className="flex items-center justify-between text-[9px] font-mono text-text-muted border-b border-surface-border/60 pb-1.5">
              <span>STREAM CHAT</span>
              <span className="text-sage">Auto-Refreshing</span>
            </div>
            {[
              { initials: 'NX', user: 'nova_x', text: 'Next segment starting right now', color: 'text-sand' },
              { initials: 'KS', user: 'kai_dev', text: 'Lost track of time watching this stream', color: 'text-sage' },
              { initials: 'MR', user: 'mira_s', text: 'Timeline just auto-loaded new clips', color: 'text-electric-brand' },
            ].map((c, i) => (
              <div key={i} className="flex items-center gap-2 text-[10px] min-w-0">
                <span className="w-5 h-5 rounded-full bg-bg-primary border border-surface-border flex items-center justify-center text-[8px] font-mono text-text-secondary shrink-0">
                  {c.initials}
                </span>
                <div className="truncate flex-1">
                  <span className={`font-mono font-semibold mr-1.5 ${c.color}`}>{c.user}</span>
                  <span className="text-text-secondary">{c.text}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-text-muted">
            <span>Continuous Timeline Sync</span>
            <span className="text-sand">Active Feed</span>
          </div>
        </div>
      );
  }
}

export function EndlessFeedStory() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const shieldRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = getPrefersReducedMotion();
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const trigger = triggerRef.current;
      if (!track || !trigger) return;

      const getMaxTranslate = () => {
        const overflow = track.scrollWidth - window.innerWidth + 64;
        return overflow > 0 ? -overflow : -320;
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: trigger,
          start: 'top top',
          end: '+=220%',
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // Step 1: Feed cards glide horizontally while Statement 1 remains legible in foreground HUD
      timeline
        .to(track, {
          x: () => getMaxTranslate() * 0.58,
          ease: 'none',
          duration: 1,
        })
        .to(
          text1Ref.current,
          { opacity: 0, y: -20, scale: 0.97, duration: 0.28, ease: 'power2.inOut' },
          0.68
        )
        // Step 2: ScrollShield intervention HUD locks in while background track dims smoothly
        .fromTo(
          shieldRef.current,
          { scale: 0.75, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.4)' },
          0.78
        )
        .fromTo(
          text2Ref.current,
          { opacity: 0, y: 24, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'power2.out' },
          0.78
        )
        .to(
          track,
          {
            x: () => getMaxTranslate(),
            opacity: 0.25,
            ease: 'none',
            duration: 1,
          },
          0.78
        );
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  // Accessible Reduced-Motion Fallback Layout
  if (reducedMotion) {
    return (
      <section className="py-20 md:py-28 bg-bg-secondary border-t border-surface-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card-glass-hud rounded-3xl p-8 text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sand/10 border border-sand/30 text-[11px] font-mono text-sand">
                <span>AUTOPILOT FEED PATTERNS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-text-primary leading-[1.1]">
                THE FEED DOESN’T KNOW{' '}
                <span className="text-gradient-sand">WHEN YOU’VE HAD ENOUGH.</span>
              </h2>
            </div>

            <div className="card-glass-hud rounded-3xl p-8 text-center space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/15 border border-sage/40 text-[11px] font-mono text-sage">
                <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                <span>SCROLLSHIELD INTERVENTION</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-text-primary leading-[1.1]">
                SO WE ADD{' '}
                <span className="text-gradient-brand">A STOPPING POINT.</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEED_CARDS.map((card) => (
              <div
                key={card.id}
                className={`relative overflow-hidden rounded-3xl bg-[#161510] bg-gradient-to-b ${card.accentTopGlow} border ${card.accentBorder} p-5 flex flex-col justify-between shadow-card-elevated space-y-4`}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-text-primary">{card.app}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${card.accentBadge}`}>
                    {card.tag}
                  </span>
                </div>
                <RealisticCardViewport card={card} />
                <div className="pt-3 border-t border-surface-border/60 flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-text-primary">{card.title}</span>
                  <span className="text-[10px] font-mono text-text-muted">{card.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={triggerRef}
      aria-label="How ScrollShield interrupts endless feed patterns"
      className="relative h-screen bg-bg-secondary flex flex-col justify-center overflow-hidden border-t border-surface-border"
    >
      {/* Low-Contrast Ambient Glow & Subtle Telemetry Grid */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-45" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #91A989 1px, transparent 1px), linear-gradient(to bottom, #91A989 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Foreground Glass HUD Overlay (Single Controlled Blur Layer for Mobile Performance) */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-4 text-center">
        {/* Statement 1 HUD */}
        <div
          ref={text1Ref}
          className="card-glass-hud px-6 py-7 sm:px-12 sm:py-10 rounded-3xl max-w-3xl w-full"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sand/10 border border-sand/30 text-[11px] font-mono text-sand mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-sand" />
            <span>FRICTIONLESS FEED MECHANICS</span>
          </div>
          <h2 className="text-2xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.08]">
            THE FEED DOESN’T KNOW{' '}
            <br className="hidden sm:inline" />
            <span className="text-gradient-sand">WHEN YOU’VE HAD ENOUGH.</span>
          </h2>
        </div>

        {/* Statement 2 HUD (ScrollShield Stopping Point) */}
        <div
          ref={text2Ref}
          className="absolute inset-0 flex flex-col items-center justify-center opacity-0 px-4"
        >
          <div className="card-glass-hud px-6 py-7 sm:px-12 sm:py-10 rounded-3xl max-w-3xl w-full flex flex-col items-center">
            <div
              ref={shieldRef}
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-surface-secondary border border-sage/50 flex items-center justify-center mb-4 shadow-glow-sage overflow-hidden"
            >
              <Image
                src="/brand/scrollshield-icon-64.png"
                alt="ScrollShield"
                width={44}
                height={44}
                className="w-10 h-10 sm:w-11 sm:h-11 object-contain"
              />
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sage/15 border border-sage/35 text-[11px] font-mono text-sage mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-sage" />
              <span>SCROLLSHIELD CHECK-IN • MINDFUL PAUSE</span>
            </div>
            <h2 className="text-2xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.08]">
              SO WE ADD{' '}
              <br className="hidden sm:inline" />
              <span className="text-gradient-brand">A STOPPING POINT.</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Horizontal Feed Track (Opaque Layered Cards — No Redundant Backdrop Blur) */}
      <div className="relative z-10 w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-7 w-max px-6 sm:px-12 py-8 items-center will-change-transform"
        >
          {FEED_CARDS.map((card, idx) => (
            <div
              key={card.id}
              className={`relative overflow-hidden w-[290px] sm:w-[345px] h-[400px] rounded-3xl bg-[#161510] bg-gradient-to-b ${card.accentTopGlow} border ${card.accentBorder} p-5 flex flex-col justify-between shrink-0 shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset,0_22px_50px_-12px_rgba(0,0,0,0.88)] ${
                idx % 2 === 0 ? 'sm:-translate-y-1.5' : 'sm:translate-y-1.5'
              }`}
            >
              {/* Top Specular Edge Highlight */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

              {/* Card Header */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-sage shrink-0 shadow-glow-sage" />
                  <span className="text-xs font-mono font-bold text-text-primary truncate">
                    {card.app}
                  </span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border shrink-0 font-semibold ${card.accentBadge}`}
                >
                  {card.tag}
                </span>
              </div>

              {/* Art-Directed Simulated Feed Interface */}
              <RealisticCardViewport card={card} />

              {/* Card Footer */}
              <div className="relative z-10 pt-3 border-t border-surface-border/80 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-text-primary truncate">{card.title}</h3>
                  <p className="text-[10px] font-mono text-text-muted truncate mt-0.5">
                    Simulated Feed Pattern • 0{card.id}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#0B0B08] border border-surface-border text-[10px] font-mono text-sand font-medium shrink-0">
                  {card.metric}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


