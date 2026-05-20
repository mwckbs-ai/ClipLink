'use client';

import { useCampaignStore } from '@/store/useCampaignStore';
import MobileContent from './MobileContent';
import clsx from 'clsx';

export default function MobilePreview() {
  const { profile, mainCta, links, theme } = useCampaignStore();

  const themeClasses = {
    minimal: 'bg-gray-50',
    kitsch: 'bg-pink-100',
    beauty: 'bg-rose-50',
  };

  return (
    <div className="sticky top-8 flex justify-center w-full max-w-[375px] mx-auto">
      {/* Mobile Device Frame */}
      <div className="relative w-full aspect-[9/19.5] max-h-[812px] bg-black rounded-[3rem] p-3 shadow-2xl border-[8px] border-gray-900 flex flex-col">
        {/* Screen Content Wrapper */}
        <div className={clsx(
          "w-full h-full rounded-[2.2rem] overflow-hidden",
          themeClasses[theme as keyof typeof themeClasses] || themeClasses.minimal
        )}>
          <MobileContent 
            profile={profile} 
            mainCta={mainCta} 
            links={links} 
            theme={theme} 
          />
        </div>
      </div>
    </div>
  );
}
