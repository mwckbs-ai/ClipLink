'use client';

import { useCampaignStore } from '@/store/useCampaignStore';
import { useState } from 'react';

export default function PublishPage() {
  const store = useCampaignStore();
  const { mainCta, goal, links, profile, theme } = store;
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState('');

  const missingItems = [];
  if (!goal) missingItems.push('영상 목적 (구매/구독/문의)');
  if (!mainCta.text || !mainCta.url) missingItems.push('메인 CTA 버튼 (문구/URL)');
  
  const isReady = missingItems.length === 0;

  const handlePublish = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, mainCta, links, profile, theme })
      });
      const data = await res.json();
      
      if (data.slug) {
        const url = `${window.location.origin}/${data.slug}`;
        setPublishedUrl(url);
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      }
    } catch (err) {
      console.error(err);
      alert('저장에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">공개 전 체크</h1>
      <p className="text-gray-500 mb-8">공유 가능한 상태인지 확인하고 링크를 발급받으세요.</p>

      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8">
        <h3 className="font-bold mb-4 text-gray-900">체크리스트</h3>
        <ul className="flex flex-col gap-3">
          <li className="flex items-center gap-3">
            <span className={mainCta.text && mainCta.url ? 'text-green-500' : 'text-red-500'}>
              {mainCta.text && mainCta.url ? '✅' : '❌'}
            </span>
            <span className={!mainCta.text || !mainCta.url ? 'font-bold text-red-500' : ''}>
              메인 CTA 버튼
            </span>
          </li>
          <li className="flex items-center gap-3">
            <span className={links.length > 0 ? 'text-green-500' : 'text-gray-400'}>
              {links.length > 0 ? '✅' : '⚠️'}
            </span>
            <span className="text-gray-700">추가 링크 블록 ({links.length}개)</span>
          </li>
          <li className="flex items-center gap-3">
            <span className={profile.name ? 'text-green-500' : 'text-gray-400'}>
              {profile.name ? '✅' : '⚠️'}
            </span>
            <span className="text-gray-700">프로필 정보</span>
          </li>
        </ul>
      </div>

      {!isReady && (
        <div className="p-4 mb-8 bg-red-50 text-red-700 rounded-lg text-sm border border-red-200">
          <p className="font-bold mb-1">다음 항목이 비어있습니다:</p>
          <ul className="list-disc pl-5">
            {missingItems.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
          <p className="mt-2">해당 항목을 채워야 링크를 생성할 수 있습니다.</p>
        </div>
      )}

      {copied && (
        <div className="p-4 mb-4 bg-green-50 text-green-700 rounded-lg text-sm border border-green-200 font-bold text-center flex flex-col gap-2">
          <span>🎉 링크가 복사됐어요! 인스타·틱톡 프로필에 붙여보세요.</span>
          <a href={publishedUrl} target="_blank" rel="noreferrer" className="underline text-green-800 break-all">{publishedUrl}</a>
        </div>
      )}

      <div className="mt-auto flex flex-col gap-3">
        <button
          onClick={handlePublish}
          disabled={!isReady || isLoading}
          className="w-full py-4 bg-black text-white rounded-lg font-bold disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:bg-gray-800"
        >
          {isLoading ? '저장 중...' : (publishedUrl ? '링크 다시 복사하기' : '공유 링크 발급 및 복사')}
        </button>
        <button
          onClick={() => window.history.back()}
          className="w-full py-4 bg-white text-gray-500 border border-gray-300 rounded-lg font-bold hover:bg-gray-50 transition-colors"
        >
          뒤로가기
        </button>
      </div>
    </div>
  );
}
