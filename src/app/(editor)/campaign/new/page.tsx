'use client';

import { useCampaignStore } from '@/store/useCampaignStore';
import { useRouter } from 'next/navigation';

export default function CampaignNewPage() {
  const router = useRouter();
  const { goal, setGoal } = useCampaignStore();

  const goals = [
    { id: 'buy', label: '구매 유도', desc: '제품 판매 링크로 보냅니다.' },
    { id: 'subscribe', label: '구독 유도', desc: '유튜브/뉴스레터 구독을 유도합니다.' },
    { id: 'inquiry', label: '협찬 문의', desc: '브랜드의 협찬 문의를 받습니다.' },
  ];

  const handleNext = () => {
    if (!goal) return;
    router.push('/campaign/cta');
  };

  return (
    <div className="flex flex-col h-full text-gray-900">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">무엇으로 전환할까요?</h1>
      <p className="text-gray-500 mb-8">이 영상에서 방문자가 해야 할 행동 하나를 고르세요.</p>

      <div className="flex flex-col gap-4 mb-auto">
        {goals.map((item) => (
          <button
            key={item.id}
            onClick={() => setGoal(item.id)}
            className={`p-6 border-2 rounded-xl text-left transition-all ${
              goal === item.id 
                ? 'border-black bg-gray-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <h3 className="font-bold text-lg mb-1 text-gray-900">{item.label}</h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={!goal}
        className="w-full py-4 bg-black text-white rounded-lg font-bold disabled:opacity-30 transition-opacity mt-8"
      >
        다음
      </button>
    </div>
  );
}
