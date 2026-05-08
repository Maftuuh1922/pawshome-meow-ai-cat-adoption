import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MOCK_CATS } from '@shared/mock-data';
import { PlayfulButton } from '@/components/ui/PlayfulButton';
import { PlayfulCard } from '@/components/ui/PlayfulCard';
import { Badge } from '@/components/ui/badge';
import { Heart, ChevronLeft, ShieldCheck, Zap, Info, Calendar, Activity } from 'lucide-react';
import { api } from '@/lib/api-client';
import { HealthRecord } from '@shared/types';
import { toast } from 'sonner';
export function CatProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cat = MOCK_CATS.find(c => c.id === id);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  useEffect(() => {
    if (id) {
      api<HealthRecord[]>(`/api/health-records/${id}`).then(setHealthRecords).catch(() => {});
    }
  }, [id]);
  if (!cat) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-8">
        <h1 className="text-9xl">😿</h1>
        <h2 className="text-4xl font-black text-navy uppercase">Cat not found!</h2>
        <PlayfulButton onClick={() => navigate('/adopt')}>Back to Catalog</PlayfulButton>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-12">
        <Link to="/adopt" className="inline-flex items-center gap-2 text-navy font-black uppercase hover:text-coral transition-colors mb-12">
          <ChevronLeft className="w-6 h-6" /> Back to Gallery
        </Link>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-8">
            <div
              className="aspect-square rounded-[3rem] border-8 border-navy shadow-hard-xl flex items-center justify-center relative overflow-hidden group"
              style={{ backgroundColor: cat.imageColor }}
            >
              <span className="text-[12rem] transform group-hover:scale-110 transition-transform duration-500">🐱</span>
              <div className="absolute top-8 right-8">
                <PlayfulButton variant="navy" className="rounded-full w-16 h-16 flex items-center justify-center p-0">
                  <Heart className="w-8 h-8 text-coral fill-coral" />
                </PlayfulButton>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <PlayfulCard className="p-6 bg-yellow/10 text-center border-dashed">
                <Zap className="w-8 h-8 mx-auto text-yellow mb-2" />
                <p className="font-black uppercase text-xs">Personality</p>
                <p className="font-bold text-navy">{cat.personality[0]}</p>
              </PlayfulCard>
              <PlayfulCard className="p-6 bg-mint/10 text-center border-dashed">
                <ShieldCheck className="w-8 h-8 mx-auto text-mint mb-2" />
                <p className="font-black uppercase text-xs">Status</p>
                <p className="font-bold text-navy">{cat.healthStatus}</p>
              </PlayfulCard>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <h1 className="text-6xl md:text-8xl font-black text-navy uppercase tracking-tighter leading-none">
                  {cat.name}
                </h1>
                <Badge className="bg-coral text-white text-xl px-6 py-2 rounded-full border-4 border-navy shadow-hard">
                  {cat.age}
                </Badge>
              </div>
              <p className="text-3xl font-bold text-navy/40 italic">{cat.breed} Explorer</p>
            </div>
            <div className="space-y-6">
               <h3 className="text-2xl font-black text-navy flex items-center gap-2">
                 <Info className="w-6 h-6 text-coral" /> The Story
               </h3>
               <p className="text-2xl font-bold text-navy/70 leading-relaxed max-w-2xl">
                 {cat.description} {cat.name} is looking for a home filled with love and treats.
               </p>
            </div>
            <div className="space-y-6">
               <h3 className="text-2xl font-black text-navy flex items-center gap-2">
                 <Activity className="w-6 h-6 text-mint" /> Health History
               </h3>
               {healthRecords.length > 0 ? (
                 <div className="space-y-4">
                   {healthRecords.map(record => (
                     <div key={record.id} className="bg-white border-4 border-navy p-4 rounded-2xl flex items-center gap-4">
                       <Calendar className="w-6 h-6 text-navy" />
                       <div>
                         <p className="font-black text-navy">{record.type}</p>
                         <p className="font-bold text-navy/50">{record.date}</p>
                       </div>
                     </div>
                   ))}
                 </div>
               ) : (
                 <p className="text-xl font-bold text-navy/40 bg-white border-4 border-navy border-dotted p-6 rounded-2xl">
                   Records coming soon from the shelter!
                 </p>
               )}
            </div>
            <div className="pt-8 flex flex-col sm:flex-row gap-6">
              <PlayfulButton 
                variant="yellow" 
                size="xl" 
                className="flex-1" 
                onClick={() => navigate(`/apply/${cat.id}`)}
              >
                Apply to Adopt
              </PlayfulButton>
              <PlayfulButton 
                variant="mint" 
                size="xl" 
                className="flex-1"
                onClick={() => toast.info("Sponsorship feature coming soon! 🐾")}
              >
                Sponsor {cat.name.split(' ')[0]}
              </PlayfulButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}