import React, { useState } from 'react';
import { MOCK_CATS } from '@shared/mock-data';
import { PlayfulCard } from '@/components/ui/PlayfulCard';
import { PlayfulButton } from '@/components/ui/PlayfulButton';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';
export function CatalogPage() {
  const [search, setSearch] = useState('');
  const filteredCats = MOCK_CATS.filter(cat => 
    cat.name.toLowerCase().includes(search.toLowerCase()) ||
    cat.breed.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 md:py-16 space-y-12">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-black text-navy dark:text-white uppercase tracking-tighter">
            The Cat <span className="text-yellow">Gallery</span>
          </h1>
          <p className="text-xl font-bold text-navy/60 dark:text-white/60">
            Browse our beautiful residents looking for a new place to call home.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-navy" />
            <Input 
              placeholder="Search by name or breed..." 
              className="pl-12 h-16 text-lg font-bold border-4 border-navy rounded-2xl shadow-hard focus-visible:ring-0"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <PlayfulButton variant="mint" className="flex gap-2 items-center">
            <Filter className="w-6 h-6" /> Filters
          </PlayfulButton>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredCats.map((cat) => (
            <PlayfulCard key={cat.id}>
              <div 
                className="h-72 border-b-4 border-navy flex items-center justify-center relative group"
                style={{ backgroundColor: cat.imageColor }}
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                <span className="text-8xl transform transition-transform group-hover:scale-125">🐱</span>
                <Badge className="absolute bottom-4 left-4 bg-white text-navy border-2 border-navy text-xs font-black uppercase">
                  {cat.healthStatus}
                </Badge>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-3xl font-black text-navy dark:text-white">{cat.name}</h3>
                    <span className="text-sm font-black text-navy/40">{cat.age}</span>
                  </div>
                  <p className="text-lg font-bold text-navy/60 line-clamp-2">{cat.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="border-2 border-navy font-bold">{cat.breed}</Badge>
                  {cat.personality.map(p => (
                    <Badge key={p} variant="secondary" className="bg-yellow/30 text-navy border-2 border-navy font-bold">{p}</Badge>
                  ))}
                </div>
                <div className="pt-2">
                  <PlayfulButton variant="yellow" className="w-full">
                    Adopt {cat.name.split(' ')[0]}
                  </PlayfulButton>
                </div>
              </div>
            </PlayfulCard>
          ))}
          {filteredCats.length === 0 && (
            <div className="col-span-full py-20 text-center space-y-6 bg-muted/30 rounded-3xl border-4 border-dashed border-navy/20">
              <div className="text-8xl">😿</div>
              <h3 className="text-3xl font-black text-navy/40">No kitties found matching that name!</h3>
              <PlayfulButton variant="coral" onClick={() => setSearch('')}>Clear Search</PlayfulButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}