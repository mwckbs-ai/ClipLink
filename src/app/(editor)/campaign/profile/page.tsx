'use client';

import { useCampaignStore } from '@/store/useCampaignStore';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const router = useRouter();
  const { profile, setProfile } = useCampaignStore();

  const handleNext = () => {
    router.push('/campaign/theme');
  };

  return (
    <div className="flex flex-col h-full min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">프로필 정보</h1>
      <p className="text-gray-500 mb-8">프로필은 짧을수록 방문자가 빨리 이해해요.</p>

      <div className="flex flex-col gap-6 mb-auto">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">크리에이터 이름</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ name: e.target.value })}
            placeholder="예: 뷰티 크리에이터 제인"
            maxLength={20}
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors text-gray-900 bg-white placeholder:text-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">한 줄 소개</label>
          <textarea
            value={profile.bio}
            onChange={(e) => setProfile({ bio: e.target.value })}
            placeholder="예: 나만의 꿀팁 대방출 ✨"
            maxLength={60}
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors resize-none h-24 text-gray-900 bg-white placeholder:text-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">협찬 문의 (이메일)</label>
          <input
            type="email"
            value={profile.contactEmail}
            onChange={(e) => setProfile({ contactEmail: e.target.value })}
            placeholder="business@example.com"
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors text-gray-900 bg-white placeholder:text-gray-400"
          />
        </div>
      </div>

      <button
        onClick={handleNext}
        className="w-full py-4 bg-black text-white rounded-lg font-bold transition-opacity mt-8"
      >
        테마 선택으로 넘어가기
      </button>
    </div>
  );
}
