import React, { useState, useEffect } from 'react';
import { PlayfulCard } from '@/components/ui/PlayfulCard';
import { PlayfulButton } from '@/components/ui/PlayfulButton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api-client';
import { AdoptionApplication, Cat } from '@shared/types';
import { Heart, Activity, FileText, User as UserIcon, Calendar } from 'lucide-react';
import { MOCK_CATS } from '@shared/mock-data';
export function DashboardPage() {
  const [apps, setApps] = useState<AdoptionApplication[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await api<AdoptionApplication[]>('/api/applications?userId=u1');
        setApps(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);
  const getCat = (id: string) => MOCK_CATS.find(c => c.id === id);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 md:py-16 space-y-12">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-yellow/10 p-10 rounded-[3rem] border-8 border-navy shadow-hard-lg">
          <div className="w-32 h-32 bg-white rounded-full border-8 border-navy flex items-center justify-center text-6xl shadow-hard-lg">
            🧑‍🌾
          </div>
          <div className="text-center md:text-left space-y-2">
            <h1 className="text-5xl font-black text-navy uppercase tracking-tighter leading-none">Cat Lover Sam</h1>
            <p className="text-xl font-bold text-navy/60">PawsHome Member since Feb 2025</p>
            <div className="flex flex-wrap gap-4 pt-2 justify-center md:justify-start">
              <Badge className="bg-mint text-navy border-2 border-navy text-sm px-4 py-1">Cat Enthusiast</Badge>
              <Badge className="bg-coral text-white border-2 border-navy text-sm px-4 py-1">{apps.length} Applications</Badge>
            </div>
          </div>
        </div>
        <Tabs defaultValue="apps" className="space-y-12">
          <TabsList className="h-20 bg-white border-4 border-navy rounded-3xl p-2 gap-4 flex w-full max-w-2xl mx-auto shadow-hard overflow-x-auto">
            <TabsTrigger value="apps" className="flex-1 text-xl font-black rounded-2xl data-[state=active]:bg-yellow data-[state=active]:border-4 border-navy transition-all">
              <FileText className="w-6 h-6 mr-2 hidden sm:block" /> Applications
            </TabsTrigger>
            <TabsTrigger value="health" className="flex-1 text-xl font-black rounded-2xl data-[state=active]:bg-mint data-[state=active]:border-4 border-navy transition-all">
              <Activity className="w-6 h-6 mr-2 hidden sm:block" /> Health
            </TabsTrigger>
            <TabsTrigger value="saved" className="flex-1 text-xl font-black rounded-2xl data-[state=active]:bg-coral data-[state=active]:text-white data-[state=active]:border-4 border-navy transition-all">
              <Heart className="w-6 h-6 mr-2 hidden sm:block" /> Saved
            </TabsTrigger>
          </TabsList>
          <TabsContent value="apps" className="space-y-8 focus-visible:ring-0">
            <div className="grid gap-6">
              {apps.map(app => {
                const cat = getCat(app.catId);
                return (
                  <PlayfulCard key={app.id} className="p-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-2xl border-4 border-navy flex items-center justify-center text-4xl shadow-hard" style={{ backgroundColor: cat?.imageColor }}>
                          🐱
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-3xl font-black text-navy">{cat?.name || "Unknown Kitty"}</h3>
                          <p className="font-bold text-navy/50">Applied on {new Date(app.timestamp).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <Badge className={`text-lg px-6 py-2 border-4 border-navy uppercase ${app.status === 'Approved' ? 'bg-mint' : 'bg-yellow'}`}>
                          {app.status}
                        </Badge>
                        <PlayfulButton variant="navy" size="sm">Details</PlayfulButton>
                      </div>
                    </div>
                  </PlayfulCard>
                );
              })}
              {apps.length === 0 && (
                <div className="text-center py-24 bg-muted/20 rounded-[3rem] border-4 border-dashed border-navy/20">
                  <div className="text-8xl mb-4">😿</div>
                  <h3 className="text-3xl font-black text-navy/40 uppercase">No applications yet!</h3>
                  <p className="text-xl font-bold text-navy/40 mb-8">Go find some new friends in the gallery!</p>
                  <PlayfulButton variant="yellow" onClick={() => window.location.href='/adopt'}>Browse Cats</PlayfulButton>
                </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="health" className="focus-visible:ring-0">
             <div className="text-center py-32 bg-mint/5 rounded-[3rem] border-8 border-navy border-dotted">
                <Activity className="w-24 h-24 mx-auto text-mint/40 mb-6" />
                <h3 className="text-4xl font-black text-navy/40 uppercase">No medical records</h3>
                <p className="text-2xl font-bold text-navy/40">Healthy pets soon! Finish an adoption to see records here.</p>
             </div>
          </TabsContent>
          <TabsContent value="saved" className="focus-visible:ring-0">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <PlayfulCard className="p-8 text-center border-dashed opacity-50">
                  <Plus className="w-16 h-16 mx-auto mb-4 text-navy/20" />
                  <p className="font-black text-navy/40">Add more favorites!</p>
               </PlayfulCard>
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
function Plus(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  )
}