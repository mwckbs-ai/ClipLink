'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCampaignStore, LinkItem } from '@/store/useCampaignStore';
import DraggableLinkList from '@/components/ui/DraggableLinkList';

export default function LinksPage() {
  const router = useRouter();
  const { links, addLink, updateLink, removeLink, reorderLinks } = useCampaignStore();
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [error, setError] = useState('');

  const handleAddLink = () => {
    if (!newTitle || !newUrl) {
      setError('제목과 URL을 모두 입력해주세요.');
      return;
    }
    
    if (newUrl && !newUrl.startsWith('http://') && !newUrl.startsWith('https://')) {
      setError('올바른 URL 형식(http:// 또는 https://)을 입력해주세요.');
      return;
    }
    
    if (links.length >= 4) {
      // Allow adding but warn according to PRD
      alert('방문자가 헷갈리지 않게 3개 이하를 추천해요.');
    }

    addLink({ title: newTitle, url: newUrl, isVisible: true });
    setNewTitle('');
    setNewUrl('');
    setError('');
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newLinks = [...links];
    [newLinks[index - 1], newLinks[index]] = [newLinks[index], newLinks[index - 1]];
    reorderLinks(newLinks);
  };

  const handleMoveDown = (index: number) => {
    if (index === links.length - 1) return;
    const newLinks = [...links];
    [newLinks[index + 1], newLinks[index]] = [newLinks[index], newLinks[index + 1]];
    reorderLinks(newLinks);
  };

  return (
    <div className="flex flex-col h-full min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold mb-2 text-gray-900">관련 링크 정리</h1>
      <p className="text-gray-500 mb-8">영상과 관련된 부가적인 링크를 3개 이하로 추가하세요.</p>

      {/* Link Addition Form */}
      <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 mb-8">
        <h3 className="font-bold text-sm mb-4 text-gray-900">새 링크 추가</h3>
        <div className="flex flex-col gap-3">
          <input 
            type="text" 
            placeholder="링크 제목 (예: 인스타그램)" 
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            maxLength={25}
            className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white placeholder:text-gray-400"
          />
          <input 
            type="url" 
            placeholder="https://..." 
            value={newUrl}
            onChange={(e) => {
              setNewUrl(e.target.value);
              setError('');
            }}
            className="w-full p-3 border border-gray-300 rounded-lg text-sm text-gray-900 bg-white placeholder:text-gray-400"
          />
          {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
          <button 
            onClick={handleAddLink}
            className="w-full py-3 bg-black text-white rounded-lg text-sm font-bold mt-2"
          >
            링크 추가
          </button>
        </div>
      </div>

      {/* Link List */}
      <div className="mb-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm">등록된 링크 ({links.length})</h3>
          {links.length >= 4 && (
            <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-md">
              전환 집중을 위해 3개 이하 권장
            </span>
          )}
        </div>
        
        <DraggableLinkList 
          links={links}
          onUpdate={updateLink}
          onRemove={removeLink}
          onMoveUp={handleMoveUp}
          onMoveDown={handleMoveDown}
        />
      </div>

      <button
        onClick={() => router.push('/campaign/profile')}
        className="w-full py-4 bg-black text-white rounded-lg font-bold transition-opacity mt-8"
      >
        프로필 설정으로 넘어가기
      </button>
    </div>
  );
}
