import React, { useState } from 'react';
import { PlayfulCard } from '@/components/ui/PlayfulCard';
import { PlayfulButton } from '@/components/ui/PlayfulButton';
import { Badge } from '@/components/ui/badge';
import { ShieldAlert, MapPin, Phone, Search, Info } from 'lucide-react';
import { MOCK_CENTERS } from '@shared/mock-data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
export function RescueTrackerPage() {
  const [search, setSearch] = useState('');
  const filteredCenters = MOCK_CENTERS.filter(center => 
    center.name.toLowerCase().includes(search.toLowerCase()) ||
    center.address.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 md:py-20 space-y-16">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 bg-coral/10 p-8 md:p-12 rounded-[3rem] border-4 border-navy shadow-hard-lg">
          <div className="flex-1 space-y-6">
            <h1 className="text-5xl md:text-7xl font-black text-navy uppercase leading-none">
              Rescue <span className="text-coral text-outline">Tracker</span>
            </h1>
            <p className="text-xl font-bold text-navy/70 leading-relaxed">
              Found a feline friend in need? Locate the nearest medical clinic or shelter instantly.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <PlayfulButton variant="coral" size="xl" className="w-full md:w-auto animate-pulse">
                  Report a Stray Now
                </PlayfulButton>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md border-4 border-navy rounded-3xl p-8 bg-white">
                <DialogHeader className="space-y-4">
                  <DialogTitle className="text-3xl font-black uppercase text-coral text-center">Urgent Report</DialogTitle>
                  <DialogDescription className="text-lg font-bold text-navy/70 text-center">
                    Please provide the location and a brief description of the cat.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <label className="font-black uppercase text-sm tracking-widest">Location</label>
                    <Input placeholder="Enter street or landmark" className="border-4 border-navy h-14 rounded-xl font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-black uppercase text-sm tracking-widest">Details</label>
                    <textarea 
                      placeholder="e.g. Orange cat, limping, near the bakery" 
                      className="w-full border-4 border-navy rounded-xl p-4 font-bold h-32 focus:outline-none"
                    />
                  </div>
                  <PlayfulButton variant="navy" className="w-full" onClick={() => alert('Report submitted!')}>
                    Send Alert
                  </PlayfulButton>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="w-full md:w-1/3 flex justify-center">
             <div className="bg-white p-8 rounded-full border-8 border-navy shadow-hard transform -rotate-12">
               <ShieldAlert className="w-32 h-32 text-coral" />
             </div>
          </div>
        </div>
        {/* Search & Directory */}
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-navy uppercase">Shelter Directory</h2>
              <p className="text-xl font-bold text-navy/50">Trusted partners in feline welfare.</p>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-navy" />
              <Input 
                placeholder="Search centers..." 
                className="pl-12 h-14 border-4 border-navy rounded-2xl shadow-hard"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCenters.map((center) => (
              <PlayfulCard key={center.id} className="p-8 hover:-translate-y-1 transition-transform group">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className={center.urgency === 'High' ? 'animate-pulse' : ''}>
                    <div className="w-20 h-20 bg-mint/20 rounded-2xl border-4 border-navy flex items-center justify-center">
                       <MapPin className="w-10 h-10 text-navy" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h3 className="text-2xl font-black text-navy group-hover:text-coral transition-colors">{center.name}</h3>
                        <Badge className="bg-navy text-white uppercase text-[10px] tracking-widest">{center.type}</Badge>
                      </div>
                      {center.urgency === 'High' && (
                        <Badge className="bg-coral text-white border-none animate-bounce">URGENT AID</Badge>
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-navy/70 font-bold">
                        <MapPin className="w-5 h-5 text-coral" />
                        <span>{center.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-navy/70 font-bold">
                        <Phone className="w-5 h-5 text-mint" />
                        <span>{center.contact}</span>
                      </div>
                    </div>
                    <div className="flex gap-4 pt-2">
                       <PlayfulButton variant="mint" size="sm" className="flex-1">Call Now</PlayfulButton>
                       <PlayfulButton variant="navy" size="sm" className="px-4"><Info className="w-5 h-5" /></PlayfulButton>
                    </div>
                  </div>
                </div>
              </PlayfulCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}