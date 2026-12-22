'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import AdSenseScript from './ads/AdSenseScript';
import { googleCmp, KEY, readConsent, type Consent as C } from '@/lib/ads';

const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';
const gaOn = /^G-[A-Z0-9]+$/.test(ga);
const btn = 'border border-gold px-4 py-2';

export default function Consent() {
  const [saved, setSaved] = useState<C | null>(null);
  const [open, setOpen] = useState(false);
  const [manage, setManage] = useState(false);
  const [draft, setDraft] = useState<C>({ analytics: false, ads: false });

  useEffect(() => {
    const v = readConsent();
    setSaved(v);
    if (v) setDraft(v);
    setOpen(!v && !googleCmp);
  }, []);

  // With Google's certified CMP, its own message collects advertising consent.
  if (googleCmp) return <AdSenseScript allowed />;

  const save = (v: C) => {
    localStorage.setItem(KEY, JSON.stringify(v));
    if (!v.analytics) {
      const parent = location.hostname.split('.').slice(-2).join('.');
      document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n.startsWith('_ga')).forEach(n => {
        for (const d of ['', `;domain=.${parent}`]) document.cookie = `${n}=;max-age=0;path=/${d}`;
      });
    }
    location.reload();
  };

  return (
    <>
      <AdSenseScript allowed={!!saved?.ads} />
      {saved?.analytics && gaOn && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
          <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}')`}</Script>
        </>
      )}
      <button className="wrap block pb-6 text-sm underline" onClick={() => setOpen(true)}>Cookie settings</button>
      {open && (
        <div role="dialog" aria-label="Cookie choices" className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] overflow-auto border-t border-gold bg-card p-5">
          <p className="mb-3">Optional cookies for analytics and advertising are used only if you allow them. <Link className="underline" href="/cookie-policy">Cookie policy</Link></p>
          {manage && (
            <fieldset className="mb-4 space-y-2">
              <legend className="sr-only">Cookie categories</legend>
              <p>Necessary: always on (stores your choice).</p>
              {(['analytics', 'ads'] as const).map(k => (
                <label key={k} className="flex gap-2">
                  <input type="checkbox" checked={draft[k]} onChange={e => setDraft({ ...draft, [k]: e.target.checked })} />
                  {k === 'ads' ? 'Advertising' : 'Analytics'}
                </label>
              ))}
            </fieldset>
          )}
          <div className="flex flex-wrap gap-3">
            <button className={btn} onClick={() => save({ analytics: true, ads: true })}>Accept all</button>
            <button className={btn} onClick={() => save({ analytics: false, ads: false })}>Reject optional</button>
            <button className={btn} onClick={() => (manage ? save(draft) : setManage(true))}>{manage ? 'Save choices' : 'Manage choices'}</button>
          </div>
        </div>
      )}
    </>
  );
}
