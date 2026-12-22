'use client';
import { useEffect, useRef, useState } from 'react';
import { adsOn, client, googleCmp, readConsent, slots, type Placement } from '@/lib/ads';

export default function AdSlot({ placement }: { placement: Placement }) {
  const [show, setShow] = useState(false);
  const pushed = useRef(false);
  const slot = slots[placement];
  useEffect(() => setShow(adsOn && !!slot && (googleCmp || !!readConsent()?.ads)), [slot]);
  useEffect(() => {
    if (!show || pushed.current) return;
    pushed.current = true;
    const w = window as unknown as { adsbygoogle?: object[] };
    (w.adsbygoogle = w.adsbygoogle || []).push({});
  }, [show]);
  if (!show) return null;
  return (
    <aside aria-label="Advertisement" className="my-10 min-h-[280px]">
      <small className="text-mute">Advertisement</small>
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  );
}
