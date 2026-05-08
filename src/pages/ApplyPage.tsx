import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PlayfulButton } from '@/components/ui/PlayfulButton';
import { PlayfulCard } from '@/components/ui/PlayfulCard';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { MOCK_CATS } from '@shared/mock-data';
import { Sparkles, ArrowRight, ArrowLeft, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '@/lib/api-client';
import { toast } from 'sonner';
export function ApplyPage() {
  const { catId } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const cat = MOCK_CATS.find(c => c.id === catId);
  const [formData, setFormData] = useState({
    applicantName: '',
    experienceLevel: 'Beginner',
    homeType: 'Apartment'
  });
  if (!cat) return null;
  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);
  const handleSubmit = async () => {
    try {
      await api('/api/applications', {
        method: 'POST',
        body: JSON.stringify({
          ...formData,
          catId: cat.id,
          userId: 'u1' // Mock user
        })
      });
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
      toast.success("Application sent! Meow!");
      navigate('/dashboard');
    } catch (e) {
      toast.error("Failed to submit application.");
    }
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 md:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Meow AI Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-mint p-8 rounded-[3rem] border-8 border-navy shadow-hard-lg space-y-6">
            <div className="w-20 h-20 bg-white rounded-3xl border-4 border-navy flex items-center justify-center text-5xl shadow-hard">
              🐱
            </div>
            <h2 className="text-3xl font-black text-navy uppercase">Meow AI Tips</h2>
            <div className="bg-white/50 p-6 rounded-2xl border-4 border-navy italic font-bold text-navy">
              {step === 1 && "Don't be shy! Tell us your name so I can purr at you properly."}
              {step === 2 && "Cats love big spaces, but a cozy apartment is perfect too!"}
              {step === 3 && "Honesty is the best catnip. We help beginners and pros alike!"}
            </div>
          </div>
          <div className="p-8 border-4 border-navy border-dashed rounded-3xl flex items-center gap-4 bg-yellow/10">
            <Heart className="w-10 h-10 text-coral" />
            <p className="font-black text-navy">You're applying for <span className="text-coral underline">{cat.name}</span>!</p>
          </div>
        </div>
        {/* Main Form */}
        <div className="lg:col-span-8 space-y-12">
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm font-black uppercase tracking-widest text-navy">
              <span>Step {step} of 3</span>
              <span>{Math.round((step / 3) * 100)}% Complete</span>
            </div>
            <Progress value={(step / 3) * 100} className="h-8 border-4 border-navy rounded-full bg-white" />
          </div>
          <PlayfulCard className="p-12 min-h-[400px] flex flex-col justify-between">
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-4xl font-black text-navy uppercase">Who are you?</h3>
                <div className="space-y-4">
                  <Label className="text-xl font-bold">Your Full Name</Label>
                  <Input 
                    value={formData.applicantName}
                    onChange={e => setFormData(f => ({ ...f, applicantName: e.target.value }))}
                    placeholder="Enter your name..." 
                    className="h-16 text-xl border-4 border-navy rounded-2xl" 
                  />
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-4xl font-black text-navy uppercase">Where do you live?</h3>
                <RadioGroup 
                  value={formData.homeType}
                  onValueChange={v => setFormData(f => ({ ...f, homeType: v as any }))}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                >
                  {['Apartment', 'House', 'Farm'].map(type => (
                    <Label key={type} className="cursor-pointer">
                      <RadioGroupItem value={type} className="sr-only" />
                      <div className={`p-8 border-4 border-navy rounded-2xl text-center font-black text-xl transition-all ${formData.homeType === type ? 'bg-yellow shadow-none translate-y-1' : 'bg-white shadow-hard hover:-translate-y-1'}`}>
                        {type}
                      </div>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-4xl font-black text-navy uppercase">Cat Experience</h3>
                <RadioGroup 
                  value={formData.experienceLevel}
                  onValueChange={v => setFormData(f => ({ ...f, experienceLevel: v as any }))}
                  className="space-y-4"
                >
                  {['Beginner', 'Intermediate', 'Pro'].map(lvl => (
                    <Label key={lvl} className="flex items-center gap-4 p-6 border-4 border-navy rounded-2xl cursor-pointer hover:bg-mint/10 transition-colors">
                      <RadioGroupItem value={lvl} className="w-8 h-8 border-4 border-navy" />
                      <span className="text-2xl font-black">{lvl}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            )}
            <div className="flex gap-6 pt-12">
              {step > 1 && (
                <PlayfulButton variant="navy" className="flex-1 flex gap-2 items-center justify-center" onClick={handleBack}>
                  <ArrowLeft className="w-6 h-6" /> Back
                </PlayfulButton>
              )}
              {step < 3 ? (
                <PlayfulButton 
                  variant="mint" 
                  className="flex-1 flex gap-2 items-center justify-center" 
                  onClick={handleNext}
                  disabled={step === 1 && !formData.applicantName}
                >
                  Continue <ArrowRight className="w-6 h-6" />
                </PlayfulButton>
              ) : (
                <PlayfulButton variant="yellow" className="flex-1 flex gap-2 items-center justify-center" onClick={handleSubmit}>
                  Submit Application <Sparkles className="w-6 h-6" />
                </PlayfulButton>
              )}
            </div>
          </PlayfulCard>
        </div>
      </div>
    </div>
  );
}