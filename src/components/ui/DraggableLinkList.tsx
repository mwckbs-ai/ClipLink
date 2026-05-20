import { LinkItem } from '@/store/useCampaignStore';
import { ArrowDown, ArrowUp, Trash2, Eye, EyeOff } from 'lucide-react';

interface LinkListProps {
  links: LinkItem[];
  onUpdate: (id: string, data: Partial<LinkItem>) => void;
  onRemove: (id: string) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
}

export default function DraggableLinkList({
  links,
  onUpdate,
  onRemove,
  onMoveUp,
  onMoveDown
}: LinkListProps) {
  if (links.length === 0) {
    return (
      <div className="p-8 border border-dashed border-gray-300 rounded-xl text-center text-gray-500 text-sm">
        <p>제품 링크, 구독 링크, 문의 링크 중<br/>하나를 추가하세요.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {links.map((link, index) => (
        <div 
          key={link.id} 
          className={`flex flex-col p-4 border rounded-lg transition-colors ${
            link.isVisible ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-200 opacity-60'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex flex-col gap-1">
              <button 
                onClick={() => onMoveUp(index)}
                disabled={index === 0}
                className="p-1 text-gray-400 hover:text-black disabled:opacity-30 transition-colors"
                title="위로 이동"
              >
                <ArrowUp size={16} />
              </button>
              <button 
                onClick={() => onMoveDown(index)}
                disabled={index === links.length - 1}
                className="p-1 text-gray-400 hover:text-black disabled:opacity-30 transition-colors"
                title="아래로 이동"
              >
                <ArrowDown size={16} />
              </button>
            </div>
            
            <div className="flex-1 flex flex-col gap-2">
              <input 
                type="text" 
                value={link.title}
                onChange={(e) => onUpdate(link.id, { title: e.target.value })}
                placeholder="링크 제목"
                className="w-full p-2 text-sm border-b border-gray-200 focus:border-black focus:outline-none bg-transparent text-gray-900 placeholder:text-gray-400"
                maxLength={25}
              />
              <input 
                type="url" 
                value={link.url}
                onChange={(e) => onUpdate(link.id, { url: e.target.value })}
                placeholder="https://"
                className="w-full p-2 text-sm border-b border-gray-200 focus:border-black focus:outline-none bg-transparent text-blue-600 placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-2 border-l pl-3 ml-2">
              <button
                onClick={() => onUpdate(link.id, { isVisible: !link.isVisible })}
                className="p-2 text-gray-500 hover:text-black transition-colors flex items-center justify-center rounded-md hover:bg-gray-100"
                title={link.isVisible ? '숨기기' : '보이기'}
              >
                {link.isVisible ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
              <button
                onClick={() => onRemove(link.id)}
                className="p-2 text-red-500 hover:text-red-700 transition-colors flex items-center justify-center rounded-md hover:bg-red-50"
                title="삭제"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
