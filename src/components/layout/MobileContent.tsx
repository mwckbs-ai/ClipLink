import clsx from 'clsx';
import { ExternalLink } from 'lucide-react';
import { LinkItem, ProfileInfo } from '@/store/useCampaignStore';

interface MobileContentProps {
  profile: ProfileInfo;
  mainCta: { text: string; url: string };
  links: LinkItem[];
  theme: string;
}

export default function MobileContent({ profile, mainCta, links, theme }: MobileContentProps) {
  const themeClasses = {
    minimal: 'bg-gray-50 text-gray-900',
    kitsch: 'bg-pink-100 text-pink-900 font-comic',
    beauty: 'bg-rose-50 text-stone-800 font-serif',
  };

  const buttonThemeClasses = {
    minimal: 'bg-black text-white hover:bg-gray-800',
    kitsch: 'bg-pink-500 text-white hover:bg-pink-600 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-black',
    beauty: 'bg-rose-800 text-rose-50 hover:bg-rose-900 rounded-full',
  };

  const linkButtonThemeClasses = {
    minimal: 'bg-white border border-gray-200 text-gray-800 hover:bg-gray-50',
    kitsch: 'bg-white border-2 border-black text-pink-900 hover:bg-pink-50 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]',
    beauty: 'bg-white border border-rose-200 text-stone-800 hover:bg-rose-50 rounded-full',
  };

  return (
    <div className={clsx(
      "w-full h-full flex flex-col items-center pt-12 pb-8 px-6 overflow-y-auto",
      themeClasses[theme as keyof typeof themeClasses] || themeClasses.minimal
    )}>
      {/* Profile Section */}
      <div className="flex flex-col items-center text-center mb-8 w-full">
        <div className="w-20 h-20 rounded-full bg-gray-200 overflow-hidden mb-4 shadow-sm border border-black/10">
          {profile.imageUrl ? (
            <img src={profile.imageUrl} alt={profile.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500 text-2xl font-bold">
              {profile.name ? profile.name.charAt(0).toUpperCase() : '?'}
            </div>
          )}
        </div>
        <h1 className="text-xl font-bold mb-2">{profile.name || '크리에이터 이름'}</h1>
        <p className="text-sm opacity-80 whitespace-pre-wrap">{profile.bio || '한 줄 소개를 입력해주세요.'}</p>
      </div>

      {/* Main CTA */}
      <div className="w-full mb-8">
        <a 
          href={mainCta.url || '#'} 
          target="_blank"
          rel="noreferrer"
          className={clsx(
            "flex items-center justify-center w-full py-4 px-6 text-base font-bold transition-all",
            buttonThemeClasses[theme as keyof typeof buttonThemeClasses] || buttonThemeClasses.minimal,
            !mainCta.text && 'opacity-50'
          )}
        >
          {mainCta.text || '핵심 전환 버튼'}
        </a>
      </div>

      {/* Link Block */}
      <div className="w-full flex flex-col gap-3">
        {links.filter(l => l.isVisible).length > 0 ? (
          links.filter(l => l.isVisible).map(link => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={clsx(
                "flex items-center justify-between w-full py-3 px-5 text-sm font-medium transition-all group",
                linkButtonThemeClasses[theme as keyof typeof linkButtonThemeClasses] || linkButtonThemeClasses.minimal
              )}
            >
              <span className="truncate pr-4">{link.title}</span>
              <ExternalLink size={16} className="opacity-50 group-hover:opacity-100" />
            </a>
          ))
        ) : (
          <div className="w-full py-3 px-5 border border-dashed border-gray-400/30 text-center text-gray-500 text-sm rounded-lg">
            관련 링크가 여기에 표시됩니다
          </div>
        )}
      </div>
      
      {/* Sponsor/Contact */}
      {profile.contactEmail && (
        <div className="mt-auto pt-8">
          <a href={`mailto:${profile.contactEmail}`} className="text-sm font-medium underline opacity-60 hover:opacity-100 transition-opacity">
            협찬 문의
          </a>
        </div>
      )}
    </div>
  );
}
