import React from 'react';
import type { Metadata } from 'next';
import { WebLoginAndPlansClient } from '@/components/account/WebLoginAndPlansClient';

export const metadata: Metadata = {
  title: 'Login & Plans — ScrollShield',
  description:
    'Sign in to your ScrollShield account to activate your 3-day ₹1 intro offer or upgrade to ScrollShield Pro.',
};

export default function LoginPage() {
  return <WebLoginAndPlansClient />;
}
