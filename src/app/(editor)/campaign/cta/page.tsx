'use client';

import { useCampaignStore } from '@/store/useCampaignStore';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CtaInputPage() {
  const router = useRouter();
  const { mainCta, setMainCta } = useCampaignStore();
  const [text, setText] = useState(mainCta.text);
  const [url, setUrl] = useState(mainCta.url);
  const [error, setError] = useState('');

  const handleNext = () => {
    // simple url validation
    if (url && !url.startsWith('http://') && !url.startsWith('https://')) {
      setError('링크 형식을 다시 확인해주세요. (http:// 또는 https:// 포함)');
      return;
    }
    setError('');
    setMainCta(text, url);
    router.push('/campaign/links');
  };

  const useTemplate = () => {
    setText('오늘 영상 속 제품 보기');
    setMainCta('오늘 영상 속 제품 보기', url);
  };

  return (
    <div className="flex flex-col h-full min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">어떤 행동을 원하시나요?</h1>
      <p className="text-gray-500 mb-8">
        방문자가 가장 먼저 누르게 될 핵심 버튼(CTA)을 설정하세요.<br/>
        명확할수록 클릭률이 높아집니다.
      </p>

      <div className="flex flex-col gap-6 mb-auto">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">버튼 문구</label>
          <input
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setMainCta(e.target.value, url);
            }}
            placeholder="예: 오늘 영상 속 링크 보기"
            maxLength={20}
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors text-gray-900 bg-white placeholder:text-gray-400"
          />
          <button 
            onClick={useTemplate}
            className="text-xs text-blue-600 font-medium mt-2 hover:underline"
          >
            + 버튼 문구가 어렵다면 예시를 눌러 시작하세요.
          </button>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">버튼 연결 링크 (URL)</label>
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError('');
              setMainCta(text, e.target.value);
            }}
            placeholder="https://"
            className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition-colors text-gray-900 bg-white placeholder:text-gray-400"
          />
          {error && <p className="text-red-500 text-xs font-bold mt-2">{error}</p>}
        </div>
      </div>

      <button
        onClick={handleNext}
        className="w-full py-4 bg-black text-white rounded-lg font-bold transition-opacity mt-8"
      >
        미리보기 / 다음 단계
      </button>
    </div>
  );
}
