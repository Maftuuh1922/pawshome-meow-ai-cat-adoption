import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayfulButton } from '@/components/ui/PlayfulButton';
import { PlayfulCard } from '@/components/ui/PlayfulCard';
import { MOCK_CATS } from '@shared/mock-data';
import { Badge } from '@/components/ui/badge';
import { Heart, ShieldAlert, Sparkles } from 'lucide-react';
export function HomePage() {
  const navigate = useNavigate();
  const featuredCats = MOCK_CATS.slice(0, 3);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-16 md:py-24 lg:py-32">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-mint/20 text-navy px-4 py-2 rounded-full border-2 border-navy font-bold animate-fade-in">
              <Sparkles className="w-5 h-5 text-mint" />
              <span>Meow AI is here to help!</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-navy dark:text-white leading-[0.9] tracking-tighter">
              FIND YOUR <span className="text-coral">PURR-FECT</span> MATE.
            </h1>
            <p className="text-2xl font-bold text-navy/70 dark:text-white/70 max-w-2xl leading-snug">
              PawsHome is the blockiest, friendliest cat adoption hub. Let Meow AI guide your journey home.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              <PlayfulButton variant="yellow" size="lg" onClick={() => navigate('/adopt')}>
                Adopt a Cat
              </PlayfulButton>
              <PlayfulButton variant="coral" size="lg" onClick={() => navigate('/rescue')}>
                Report a Stray
              </PlayfulButton>
            </div>
          </div>
          <div className="flex-1 relative w-full max-w-lg">
            <div className="aspect-square bg-yellow rounded-[4rem] border-8 border-navy shadow-hard-xl flex items-center justify-center animate-float overflow-hidden">
               <img 
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800" 
                  alt="Cute Cat" 
                  className="w-full h-full object-cover mix-blend-multiply opacity-80"
               />
               <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white border-4 border-navy p-6 rounded-3xl shadow-hard w-4/5">
                 <p className="text-navy font-black text-xl italic">"Meow! I'm Sir Paws-a-Lot, ready for my forever home!"</p>
               </div>
            </div>
          </div>
        </div>
        {/* Featured Section */}
        <section className="mt-32 space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-navy dark:text-white uppercase">Featured Felines</h2>
              <p className="text-xl font-bold text-navy/60 dark:text-white/60">Meet the local legends waiting for you.</p>
            </div>
            <PlayfulButton variant="mint" onClick={() => navigate('/adopt')}>View All Cats</PlayfulButton>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredCats.map((cat) => (
              <PlayfulCard key={cat.id} className="group">
                <div 
                  className="h-64 border-b-4 border-navy flex items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: cat.imageColor }}
                >
                  <Heart className="absolute top-4 right-4 w-8 h-8 text-white/50 group-hover:text-coral transition-colors" />
                  <span className="text-6xl">🐱</span>
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-3xl font-black text-navy dark:text-white">{cat.name}</h3>
                    <Badge className="bg-navy text-white border-none text-sm px-3 py-1">{cat.age}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.personality.map(tag => (
                      <span key={tag} className="bg-white border-2 border-navy px-3 py-1 rounded-full text-xs font-black uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <PlayfulButton className="w-full" onClick={() => navigate(`/cat/${cat.id}`)}>
                    Meet {cat.name.split(' ')[0]}
                  </PlayfulButton>
                </div>
              </PlayfulCard>
            ))}
          </div>
        </section>
        {/* Rescue CTA */}
        <section className="mt-32">
          <PlayfulCard className="bg-coral dark:bg-coral border-navy p-12 text-center space-y-8 shadow-hard-xl">
            <div className="inline-block bg-white p-6 rounded-full border-4 border-navy mb-4">
              <ShieldAlert className="w-16 h-16 text-coral" />
            </div>
            <h2 className="text-5xl font-black text-white uppercase tracking-tighter">Emergency Rescue needed?</h2>
            <p className="text-2xl font-bold text-white/90 max-w-3xl mx-auto">
              Our Rescue Tracker connects you with nearby shelters and medical aid instantly. Every life matters.
            </p>
            <PlayfulButton variant="navy" size="lg">Open Rescue Map</PlayfulButton>
          </PlayfulCard>
        </section>
      </div>
    </div>
  );
}