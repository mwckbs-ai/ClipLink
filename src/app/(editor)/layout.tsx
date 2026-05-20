import MobilePreview from '@/components/layout/MobilePreview';

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full min-h-screen">
      {/* Left Editor Area */}
      <main className="flex-1 w-full flex justify-center bg-white border-r border-gray-200">
        <div className="w-full max-w-[600px] px-6 py-12 pb-32">
          {children}
        </div>
      </main>
      
      {/* Right Preview Area (Hidden on small screens) */}
      <aside className="hidden lg:flex w-[480px] bg-gray-50 flex-col items-center py-12 px-8 border-l border-gray-200">
        <MobilePreview />
      </aside>
    </div>
  );
}
