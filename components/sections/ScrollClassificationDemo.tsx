'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { ArrowUp, ArrowDown, ArrowLeftRight, MousePointerClick, CheckCircle2, XCircle } from 'lucide-react';

const GESTURE_TYPES = [
  {
    id: 'up',
    label: 'Swipe Up (Forward Scroll)',
    eventType: 'TYPE_VIEW_SCROLLED (dy > 0)',
    result: '+1 Counted',
    valid: true,
    icon: ArrowUp,
    desc: 'Logical forward scroll gesture detected locally.',
  },
  {
    id: 'down',
    label: 'Swipe Down (Scroll Back)',
    eventType: 'TYPE_VIEW_SCROLLED (dy < 0)',
    result: 'Ignored',
    valid: false,
    icon: ArrowDown,
    desc: 'Scrolling backward up the feed is safely ignored.',
  },
  {
    id: 'side',
    label: 'Swipe Left / Right',
    eventType: 'HORIZONTAL_AXIS_EVENT',
    result: 'Ignored',
    valid: false,
    icon: ArrowLeftRight,
    desc: 'Horizontal carousel swipes do not increase count.',
  },
  {
    id: 'tap',
    label: 'Tap / Select Item',
    eventType: 'TYPE_VIEW_CLICKED',
    result: 'Ignored',
    valid: false,
    icon: MousePointerClick,
    desc: 'Tapping videos, buttons, or links is ignored.',
  },
];

export function ScrollClassificationDemo() {
  const [activeGesture, setActiveGesture] = useState('up');
  const [demoCount, setDemoCount] = useState(34);

  const handleSimulate = (gestureId: string) => {
    setActiveGesture(gestureId);
    if (gestureId === 'up') {
      setDemoCount((prev) => prev + 1);
    }
  };

  const selectedGesture = GESTURE_TYPES.find((g) => g.id === activeGesture) || GESTURE_TYPES[0];

  return (
    <section className="py-24 md:py-32 bg-bg-secondary border-t border-surface-border relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-primary border border-sage/30 text-xs font-mono text-sage shadow-glow-sage">
            <span>Gesture Classification Engine</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
            How ScrollShield Counts Only Real Feeds.
          </h2>
          <p className="text-base text-text-secondary">
            Select a gesture below to preview how Android Accessibility events are filtered locally on your device.
          </p>
        </div>

        {/* Interactive Demo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Left Column: Interactive Gesture Cards */}
          <div className="lg:col-span-6 space-y-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-muted">
                Simulate Input Gesture
              </h3>
              <span className="text-[11px] font-mono text-sage">Click to test</span>
            </div>
            {GESTURE_TYPES.map((g) => {
              const Icon = g.icon;
              const isSelected = activeGesture === g.id;
              return (
                <button
                  key={g.id}
                  onClick={() => handleSimulate(g.id)}
                  type="button"
                  aria-pressed={isSelected}
                  className={`w-full p-4 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage ${
                    isSelected
                      ? 'bg-gradient-to-r from-surface-secondary to-surface-primary border-sage/60 text-text-primary shadow-card-elevated'
                      : 'bg-surface-primary/75 border-surface-border text-text-secondary hover:border-surface-border/90 hover:bg-surface-primary'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      g.valid
                        ? 'bg-sage/15 text-sage border-sage/35'
                        : 'bg-surface-secondary text-text-muted border-surface-border'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-text-primary truncate">{g.label}</div>
                      <div className="text-xs text-text-muted mt-0.5 leading-snug">{g.desc}</div>
                    </div>
                  </div>

                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border shrink-0 ${
                    g.valid
                      ? 'bg-sage/15 text-sage border-sage/30'
                      : 'bg-surface-secondary text-text-muted border-surface-border'
                  }`}>
                    {g.result}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Product Preview Card */}
          <div className="lg:col-span-6 card-preview p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between border-b border-surface-border pb-4">
              <div className="flex items-center gap-2">
                <div className="relative w-6 h-6 rounded-md overflow-hidden border border-sage/40">
                  <Image src="/brand/scrollshield-icon-32.png" alt="ScrollShield" fill className="object-cover" />
                </div>
                <span className="text-xs font-mono font-semibold text-text-primary">On-Device Classifier Preview</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-sage/10 border border-sage/30">
                <span className="w-2 h-2 rounded-full bg-sage" />
                <span className="text-[11px] font-mono text-sage font-semibold">Local Engine</span>
              </div>
            </div>

            {/* Live Floating Counter Badge Display */}
            <div className="card-inset p-6 text-center space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                Simulated Floating Counter
              </div>
              <div className="inline-flex items-center justify-center gap-3 px-5 py-2.5 rounded-2xl bg-surface-primary border border-sage/40 shadow-glow-sage">
                <div className="relative w-7 h-7 rounded-lg overflow-hidden border border-sage/40 shrink-0">
                  <Image src="/brand/scrollshield-icon-64.png" alt="" fill className="object-cover" />
                </div>
                <div className="text-4xl font-extrabold text-text-primary font-mono">
                  <AnimatedCounter value={demoCount} />
                </div>
              </div>
              <p className="text-xs text-text-muted">Forward Feed Gestures Tracked in Session</p>
            </div>

            {/* Event Classification Telemetry & Result Banner */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-text-muted px-1">
                <span>Event: {selectedGesture.eventType}</span>
                <span>Deduplicated</span>
              </div>
              <div className={`p-4 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                selectedGesture.valid
                  ? 'bg-sage/10 border-sage/40 text-sage'
                  : 'bg-surface-secondary/90 border-surface-border text-text-secondary'
              }`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  {selectedGesture.valid ? (
                    <CheckCircle2 className="w-5 h-5 text-sage shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-text-muted shrink-0" />
                  )}
                  <span className="text-xs font-mono font-bold truncate">
                    {selectedGesture.label} → {selectedGesture.result}
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-bg-primary/70 border border-surface-border shrink-0">
                  {selectedGesture.valid ? 'Increment' : 'Filtered'}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
