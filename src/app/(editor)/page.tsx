export default function Home() {
  return (
    <div className="flex flex-col h-full justify-center space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-4">ClipLink</h1>
        <p className="text-gray-600">
          터진 영상 하나만 골라보세요. <br/>전환 페이지를 바로 만들 수 있어요.
        </p>
      </div>

      <a 
        href="/campaign/new"
        className="block w-full py-4 text-center bg-black text-white rounded-lg font-bold hover:bg-gray-800 transition-colors"
      >
        영상별 링크 페이지 만들기
      </a>
    </div>
  );
}
