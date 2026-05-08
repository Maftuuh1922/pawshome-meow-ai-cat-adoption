import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayfulButton } from '@/components/ui/PlayfulButton';
import { PlayfulCard } from '@/components/ui/PlayfulCard';
import { Progress } from '@/components/ui/progress';
import { Sparkles, MessageCircle, Heart, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MOCK_CATS } from '@shared/mock-data';
import { useNavigate } from 'react-router-dom';
const QUESTIONS = [
  {
    id: 1,
    question: "How much energy do you have for playtime?",
    options: ["I'm a marathon runner!", "I like gentle strolls.", "I prefer professional napping."],
    category: "energy"
  },
  {
    id: 2,
    question: "Do you have other pets at home?",
    options: ["Yes, a whole zoo!", "Maybe a quiet friend.", "It's just me for now."],
    category: "social"
  },
  {
    id: 3,
    question: "How do you feel about 'vocal' roommates?",
    options: ["I love a good chat!", "Occasional meows are fine.", "Silence is golden."],
    category: "vocal"
  },
  {
    id: 4,
    question: "Your ideal weekend is...",
    options: ["Adventure and exploring!", "Curled up with a book.", "Hosting a big party!"],
    category: "lifestyle"
  }
];
export function MatcherPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const navigate = useNavigate();
  const handleAnswer = (answer: string) => {
    const nextAnswers = [...answers, answer];
    setAnswers(nextAnswers);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD166', '#EF476F', '#06D6A0']
      });
    }
  };
  const reset = () => {
    setStep(0);
    setAnswers([]);
    setIsFinished(false);
  };
  const matchedCat = MOCK_CATS[Math.floor(Math.random() * MOCK_CATS.length)];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 md:py-20 lg:py-24 max-w-3xl mx-auto">
        {!isFinished ? (
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 bg-yellow/20 text-navy px-6 py-2 rounded-full border-4 border-navy font-black uppercase tracking-widest text-sm animate-bounce">
                <Sparkles className="w-5 h-5" />
                Meow AI Matcher
              </div>
              <h1 className="text-5xl font-black text-navy uppercase tracking-tighter">Find your soulmate!</h1>
              <div className="pt-4">
                <Progress value={(step / QUESTIONS.length) * 100} className="h-6 border-4 border-navy rounded-full bg-white overflow-hidden" />
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-12 -left-6 bg-mint p-4 rounded-3xl border-4 border-navy shadow-hard z-10">
                <span className="text-4xl">🐱</span>
              </div>
              <PlayfulCard className="p-10 pt-16 bg-white relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="bg-muted p-6 rounded-2xl border-4 border-navy border-dashed relative">
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-4 h-4 bg-muted border-l-4 border-b-4 border-navy rotate-45" />
                      <p className="text-2xl font-black text-navy leading-tight italic">
                        "{QUESTIONS[step].question}"
                      </p>
                    </div>
                    <div className="grid gap-4">
                      {QUESTIONS[step].options.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleAnswer(option)}
                          className="w-full text-left p-6 text-xl font-bold rounded-2xl border-4 border-navy bg-white hover:bg-yellow hover:-translate-y-1 transition-all shadow-hard active:translate-y-1 active:shadow-none"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </PlayfulCard>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-12"
          >
            <div className="space-y-4">
              <h2 className="text-6xl font-black text-navy uppercase tracking-tighter">It's a Match!</h2>
              <p className="text-2xl font-bold text-navy/60">Meow AI has found your purr-fect companion.</p>
            </div>
            <PlayfulCard className="max-w-sm mx-auto overflow-hidden">
              <div className="h-64 flex items-center justify-center relative" style={{ backgroundColor: matchedCat.imageColor }}>
                <span className="text-8xl">🐱</span>
                <div className="absolute top-4 right-4 bg-white p-2 rounded-full border-4 border-navy">
                  <Heart className="w-8 h-8 text-coral fill-coral" />
                </div>
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-3xl font-black text-navy">{matchedCat.name}</h3>
                <p className="text-lg font-bold text-navy/60">{matchedCat.description}</p>
                <PlayfulButton className="w-full" variant="yellow" onClick={() => navigate(`/cat/${matchedCat.id}`)}>
                  Adopt {matchedCat.name.split(' ')[0]}
                </PlayfulButton>
              </div>
            </PlayfulCard>
            <div className="flex justify-center gap-6">
              <PlayfulButton variant="mint" onClick={reset} className="flex gap-2 items-center">
                <RotateCcw className="w-6 h-6" /> Retake Quiz
              </PlayfulButton>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}