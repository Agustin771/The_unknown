'use client';
import Script from 'next/script';
import { adsOn, client } from '@/lib/ads';
export default function AdSenseScript({ allowed }: { allowed: boolean }) {
  if (!adsOn || !allowed) return null;
  return <Script async crossOrigin="anonymous" strategy="afterInteractive" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`} />;
}
