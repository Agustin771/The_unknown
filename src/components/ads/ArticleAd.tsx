import AdSlot from './AdSlot';
export default function ArticleAd({ position }: { position: 'Top' | 'Middle' | 'Bottom' }) {
  return <AdSlot placement={`article${position}`} />;
}
