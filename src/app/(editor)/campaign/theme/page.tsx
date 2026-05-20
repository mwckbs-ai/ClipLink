'use client';

import { useCampaignStore } from '@/store/useCampaignStore';
import { useRouter } from 'next/navigation';
import clsx from 'clsx';

export default function ThemePage() {
  const router = useRouter();
  const { theme, setTheme } = useCampaignStore();

  const themes = [
    { id: 'minimal', name: '미니멀 (Minimal)', desc: '깔끔하고 정돈된 기본 테마' },
    { id: 'kitsch', name: '키치 (Kitsch)', desc: '팝하고 개성 넘치는 테마' },
    { id: 'beauty', name: '뷰티 (Beauty)', desc: '우아하고 부드러운 테마' },
  ];

  return (
    <div className="flex flex-col h-full min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">테마 선택</h1>
      <p className="text-gray-500 mb-8">계정 분위기와 가장 가까운 테마를 골라보세요.</p>

      <div className="flex flex-col gap-4 mb-auto">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={clsx(
              "p-6 border-2 rounded-xl text-left transition-all",
              theme === t.id ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
            )}
          >
            <h3 className="font-bold text-lg mb-1 text-gray-900">{t.name}</h3>
            <p className="text-gray-500 text-sm">{t.desc}</p>
          </button>
        ))}
      </div>

      <button
        onClick={() => router.push('/campaign/publish')}
        className="w-full py-4 bg-black text-white rounded-lg font-bold transition-opacity mt-8"
      >
        공개 전 체크
      </button>
    </div>
  );
}
