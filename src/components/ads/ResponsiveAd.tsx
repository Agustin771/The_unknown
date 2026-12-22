import AdSlot from './AdSlot';
import type { Placement } from '@/lib/ads';
export default function ResponsiveAd({ placement = 'banner' }: { placement?: Placement }) {
  return <div className="wrap"><AdSlot placement={placement} /></div>;
}
