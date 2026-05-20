import MobileContent from '@/components/layout/MobileContent';

async function getCampaign(slug: string) {
  // SSR Fetch to mock api
  const res = await fetch(`http://localhost:3000/api/campaigns?slug=${slug}`, {
    cache: 'no-store'
  });
  
  if (!res.ok) {
    return null;
  }
  
  return res.json();
}

export default async function VisitorPage({ params }: { params: { slug: string } }) {
  const campaign = await getCampaign(params.slug);

  if (!campaign) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 text-gray-500 flex-col gap-4">
        <h1 className="text-2xl font-bold">페이지를 찾을 수 없습니다</h1>
        <p>삭제되었거나 잘못된 링크입니다.</p>
      </div>
    );
  }

  return (
    <main className="w-full h-screen max-w-[480px] mx-auto bg-white shadow-xl relative overflow-hidden">
      <MobileContent 
        profile={campaign.profile}
        mainCta={campaign.mainCta}
        links={campaign.links}
        theme={campaign.theme}
      />
      {/* ClipLink Branding */}
      <div className="absolute bottom-4 left-0 w-full flex justify-center pointer-events-none">
        <div className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-xs font-bold shadow-sm border border-black/5 opacity-80">
          Made with ClipLink
        </div>
      </div>
    </main>
  );
}
