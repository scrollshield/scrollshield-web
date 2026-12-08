'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  ShieldCheck,
  Mail,
  KeyRound,
  CheckCircle2,
  Sparkles,
  LogOut,
  Clock,
  CreditCard,
  UserCheck,
  AlertCircle,
} from 'lucide-react';
import { getInitialBackendBaseUrl, resolveBackendBaseUrl } from '@/lib/backendUrl';

interface Entitlement {
  status: 'TRIAL_PENDING' | 'TRIAL_ACTIVE' | 'PRO_ACTIVE' | 'EXPIRED';
  isAllowed: boolean;
  isPendingPayment: boolean;
  eligibleForIntroOffer: boolean;
  isTrial: boolean;
  isPro: boolean;
  isExpired: boolean;
  planId: string | null;
  hoursRemaining: number;
  daysRemaining: number;
  trialEndsAt: string | null;
  subscriptionExpiresAt: string | null;
}

interface UserInfo {
  id: string;
  email: string;
  fullName: string | null;
}

interface PlanItem {
  id: string;
  planCode: string;
  name: string;
  description: string | null;
  priceInr: number;
  priceUsd: number;
  durationDays: number;
  badge: string | null;
  features: string[] | null;
}

const USER_TOKEN_KEY = 'scrollshield_user_token';

export function WebLoginAndPlansClient() {
  const [mounted, setMounted] = useState(false);
  const [apiBase, setApiBase] = useState(() => getInitialBackendBaseUrl());
  const [token, setToken] = useState('');
  const [user, setUser] = useState<UserInfo | null>(null);
  const [entitlement, setEntitlement] = useState<Entitlement | null>(null);
  const [plans, setPlans] = useState<PlanItem[]>([]);

  // Auth form state
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [devOtpHint, setDevOtpHint] = useState('');
  const [fullNameInput, setFullNameInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [loadingPlans, setLoadingPlans] = useState(false);
  const [loadingAccount, setLoadingAccount] = useState(false);
  const [purchasingCode, setPurchasingCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      const resolvedApi = await resolveBackendBaseUrl();
      if (!active) return;
      const savedToken = localStorage.getItem(USER_TOKEN_KEY) || '';
      // Remove any legacy stale local API override so local IP changes & Netlify work automatically
      localStorage.removeItem('scrollshield_user_api');
      setApiBase(resolvedApi);
      if (savedToken) setToken(savedToken);
      setMounted(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const loadPlans = useCallback(async (baseUrl: string) => {
    setLoadingPlans(true);
    try {
      const res = await fetch(`${baseUrl.replace(/\/+$/, '')}/api/plans`);
      const data = await res.json();
      if (Array.isArray(data.plans)) setPlans(data.plans);
    } catch {
      // backend might be offline
    } finally {
      setLoadingPlans(false);
    }
  }, []);

  const loadAccountState = useCallback(
    async (authToken: string, baseUrl: string) => {
      const clean = baseUrl.replace(/\/+$/, '');
      setLoadingAccount(true);
      try {
        const [profRes, entRes] = await Promise.all([
          fetch(`${clean}/api/profile`, { headers: { Authorization: `Bearer ${authToken}` } }),
          fetch(`${clean}/api/entitlement`, { headers: { Authorization: `Bearer ${authToken}` } }),
        ]);
        if (profRes.status === 401 || entRes.status === 401) {
          localStorage.removeItem(USER_TOKEN_KEY);
          setToken('');
          setUser(null);
          setEntitlement(null);
          return;
        }
        const profData = await profRes.json();
        const entData = await entRes.json();
        if (entData.entitlement) setEntitlement(entData.entitlement);
        if (profData.profile) {
          setFullNameInput(profData.profile.fullName || '');
          setUser(prev =>
            prev
              ? { ...prev, fullName: profData.profile.fullName || prev.fullName }
              : { id: profData.profile.userId, email: localStorage.getItem('scrollshield_user_email') || '', fullName: profData.profile.fullName || null },
          );
        }
      } catch {
        setErrorMsg(`Cannot connect to ScrollShield backend at ${clean}.`);
      } finally {
        setLoadingAccount(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (!mounted) return;
    loadPlans(apiBase);
    if (token) {
      loadAccountState(token, apiBase);
    }
  }, [mounted, apiBase, token, loadPlans, loadAccountState]);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setBusy(true);
    try {
      const clean = apiBase.trim().replace(/\/+$/, '');
      const res = await fetch(`${clean}/api/auth/email/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to send verification code');
      } else {
        setOtpSent(true);
        setDevOtpHint(data.devOtpPreview || '');
        setSuccessMsg('6-digit verification code sent to your email.');
      }
    } catch {
      setErrorMsg(`Cannot reach backend at ${apiBase}. Make sure scrollshield-backend is running.`);
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setBusy(true);
    try {
      const clean = apiBase.trim().replace(/\/+$/, '');
      const res = await fetch(`${clean}/api/auth/email/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), code: otpCode.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setErrorMsg(data.error || 'Invalid or expired code');
      } else {
        localStorage.setItem(USER_TOKEN_KEY, data.token);
        localStorage.setItem('scrollshield_user_email', data.user?.email || email.trim());
        window.dispatchEvent(new Event('scrollshield-auth-change'));
        setToken(data.token);
        setUser(data.user);
        setEntitlement(data.entitlement);
        setFullNameInput(data.profile?.fullName || data.user?.fullName || '');
        setOtpSent(false);
        setOtpCode('');
        setDevOtpHint('');
        await loadPlans(clean);
      }
    } catch {
      setErrorMsg('Verification failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !fullNameInput.trim()) return;
    setBusy(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const clean = apiBase.replace(/\/+$/, '');
      const res = await fetch(`${clean}/api/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ fullName: fullNameInput.trim() }),
      });
      if (res.ok) {
        setUser(prev => (prev ? { ...prev, fullName: fullNameInput.trim() } : prev));
        setSuccessMsg('Profile name updated.');
      }
    } finally {
      setBusy(false);
    }
  };

  const handlePurchasePlan = async (plan: PlanItem) => {
    if (!token) return;
    setPurchasingCode(plan.planCode);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const clean = apiBase.replace(/\/+$/, '');
      const res = await fetch(`${clean}/api/entitlement/web-checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          planCode: plan.planCode,
          paymentReference: `web_pay_${plan.planCode}_${Date.now()}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not activate plan.');
      } else {
        setEntitlement(data.entitlement);
        setSuccessMsg(
          `Activated "${plan.name}"! Sign in with ${user?.email || 'this email'} inside the ScrollShield Android app to unlock immediately.`,
        );
      }
    } catch {
      setErrorMsg('Payment verification failed. Check backend connection.');
    } finally {
      setPurchasingCode(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(USER_TOKEN_KEY);
    localStorage.removeItem('scrollshield_user_email');
    window.dispatchEvent(new Event('scrollshield-auth-change'));
    setToken('');
    setUser(null);
    setEntitlement(null);
    setSuccessMsg('');
    setErrorMsg('');
  };

  if (!mounted) {
    return (
      <section className="py-24 px-4 min-h-[75vh] flex items-center justify-center bg-bg-primary">
        <div className="text-xs font-mono text-text-muted">Loading ScrollShield Account...</div>
      </section>
    );
  }

  const visiblePlans = plans.filter(
    pl => pl.planCode !== 'scrollshield_intro_3d' || entitlement?.eligibleForIntroOffer,
  );

  return (
    <section className="py-14 md:py-20 bg-bg-primary min-h-[82vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {!token ? (
          <div className="max-w-md mx-auto card-preview p-7 sm:p-9 space-y-6">
            <div className="space-y-2 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/10 border border-sage/30 text-xs font-mono text-sage">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SCROLLSHIELD ACCOUNT</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                Sign in to Upgrade
              </h1>
              <p className="text-xs sm:text-sm text-text-secondary">
                Sign in with your email to activate the ₹1 3-day intro offer or choose a ScrollShield Pro plan.
              </p>
            </div>

            {!otpSent ? (
              <form onSubmit={handleRequestOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-text-muted mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-text-muted absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-primary border border-surface-border text-sm text-text-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-text-muted mb-1.5">
                    Backend Server URL
                  </label>
                  <input
                    type="url"
                    required
                    value={apiBase}
                    onChange={e => setApiBase(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-bg-primary border border-surface-border text-xs font-mono text-text-secondary"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-3 rounded-xl bg-sage text-bg-primary font-bold text-sm hover:opacity-95 transition-opacity disabled:opacity-60"
                >
                  {busy ? 'Sending Code...' : 'Continue with Email →'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-text-muted mb-1.5">
                    Enter 6-Digit Code sent to {email}
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-text-muted absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={e => setOtpCode(e.target.value)}
                      placeholder="123456"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-primary border border-surface-border text-base font-mono tracking-widest text-text-primary"
                    />
                  </div>
                </div>

                {devOtpHint && (
                  <div className="p-3 rounded-xl bg-sand/10 border border-sand/30 text-xs font-mono text-sand">
                    Dev Mode OTP Preview: <strong>{devOtpHint}</strong>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-3 rounded-xl bg-sage text-bg-primary font-bold text-sm hover:opacity-95 transition-opacity disabled:opacity-60"
                >
                  {busy ? 'Verifying...' : 'Verify & Continue →'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setOtpCode('');
                    setDevOtpHint('');
                  }}
                  className="w-full py-2 text-xs font-mono text-text-muted hover:text-text-primary"
                >
                  ← Change Email
                </button>
              </form>
            )}

            {errorMsg && (
              <div className="p-3 rounded-xl bg-coral-brand/10 border border-coral-brand/30 text-xs text-coral-brand flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="p-3 rounded-xl bg-sage/10 border border-sage/30 text-xs text-sage">
                {successMsg}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Account Header + Entitlement Banner */}
            <div className="card-preview p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-secondary border border-surface-border text-xs font-mono text-sage">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{user?.email || 'Signed In'}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                  {user?.fullName ? `Welcome, ${user.fullName}` : 'Manage Your ScrollShield Plan'}
                </h1>

                {entitlement && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                        entitlement.isPro
                          ? 'bg-sage/15 text-sage border-sage/40'
                          : entitlement.isTrial
                          ? 'bg-sand/15 text-sand border-sand/40'
                          : 'bg-coral-brand/15 text-coral-brand border-coral-brand/40'
                      }`}
                    >
                      {entitlement.status}
                    </span>
                    <span className="text-xs font-mono text-text-secondary flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-sage" />
                      {entitlement.isAllowed
                        ? `${entitlement.daysRemaining}d (${entitlement.hoursRemaining}h) remaining`
                        : entitlement.isPendingPayment
                        ? 'Activate the ₹1 3-day intro offer or pick a Pro plan below'
                        : 'Trial expired — choose a Pro plan below to continue'}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <form onSubmit={handleSaveName} className="flex items-center gap-2">
                  <input
                    value={fullNameInput}
                    onChange={e => setFullNameInput(e.target.value)}
                    placeholder="Your Name"
                    className="px-3 py-2 rounded-xl bg-bg-primary border border-surface-border text-xs text-text-primary"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-3.5 py-2 rounded-xl bg-surface-secondary border border-surface-border text-xs font-mono text-text-primary hover:border-sage/50"
                  >
                    Save Name
                  </button>
                </form>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-coral-brand/15 border border-coral-brand/30 text-xs font-mono text-coral-brand"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="p-4 rounded-2xl bg-coral-brand/10 border border-coral-brand/30 text-sm text-coral-brand">
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="p-4 rounded-2xl bg-sage/15 border border-sage/40 text-sm text-sage flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Plans Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h2 className="text-xl font-extrabold text-text-primary flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-sage" />
                  <span>Choose Your ScrollShield Plan</span>
                </h2>
                <span className="text-xs font-mono text-text-muted">
                  Longer plans have lower per-day cost
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {(loadingPlans || loadingAccount) && visiblePlans.length === 0 ? (
                  Array.from({ length: 3 }).map((_, idx) => (
                    <div key={idx} className="card-surface p-6 rounded-3xl space-y-4 animate-pulse">
                      <div className="h-5 w-32 rounded bg-surface-secondary" />
                      <div className="h-9 w-24 rounded bg-surface-secondary" />
                      <div className="h-3 w-full rounded bg-surface-secondary/70" />
                      <div className="h-10 w-full rounded-xl bg-surface-secondary" />
                    </div>
                  ))
                ) : visiblePlans.map(plan => {
                  const perDay = (plan.priceInr / Math.max(1, plan.durationDays)).toFixed(2);
                  const isIntro = plan.planCode === 'scrollshield_intro_3d';
                  const isBest = plan.planCode === 'scrollshield_pro_yearly';
                  return (
                    <div
                      key={plan.id}
                      className={`p-6 rounded-3xl border flex flex-col justify-between space-y-6 ${
                        isIntro
                          ? 'bg-gradient-to-b from-sand/15 via-surface-primary to-surface-primary border-sand/45'
                          : isBest
                          ? 'bg-gradient-to-b from-sage/15 via-surface-primary to-surface-primary border-sage/50 shadow-glow-sage'
                          : 'card-surface'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-lg font-extrabold text-text-primary">{plan.name}</h3>
                          {plan.badge && (
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                                isIntro
                                  ? 'bg-sand/15 text-sand border-sand/40'
                                  : 'bg-sage/15 text-sage border-sage/35'
                              }`}
                            >
                              {plan.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-extrabold text-text-primary font-mono">
                            ₹{plan.priceInr}
                          </span>
                          <span className="text-xs font-mono text-text-muted">
                            / {plan.durationDays === 3650 ? 'Lifetime' : `${plan.durationDays} days`}
                          </span>
                        </div>

                        <div className="text-xs font-mono text-sage">
                          Only ₹{perDay} / day
                        </div>

                        {plan.description && (
                          <p className="text-xs text-text-secondary leading-relaxed">
                            {plan.description}
                          </p>
                        )}

                        {Array.isArray(plan.features) && plan.features.length > 0 && (
                          <ul className="space-y-1.5 pt-2">
                            {plan.features.map((feat, idx) => (
                              <li key={idx} className="text-xs text-text-secondary flex items-start gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-sage shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={purchasingCode !== null}
                        onClick={() => handlePurchasePlan(plan)}
                        className={`w-full py-3 rounded-xl font-bold text-xs font-mono transition-opacity disabled:opacity-60 ${
                          isIntro
                            ? 'bg-sand text-bg-primary'
                            : 'bg-sage text-bg-primary'
                        }`}
                      >
                        {purchasingCode === plan.planCode
                          ? 'Activating...'
                          : isIntro
                          ? `Unlock 3-Day Trial for ₹${plan.priceInr} →`
                          : `Purchase ${plan.name} (₹${plan.priceInr}) →`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
