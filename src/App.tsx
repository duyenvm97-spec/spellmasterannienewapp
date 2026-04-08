import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { topics, Topic, Word } from './data/vocabulary';
import { useProgress } from './hooks/useProgress';
import { useSpeech } from './hooks/useSpeech';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { getPronunciationFeedback } from './services/geminiService';
import { 
  BookOpen, 
  Mic, 
  SpellCheck, 
  Trophy, 
  Home, 
  ChevronLeft, 
  Play, 
  CheckCircle2, 
  XCircle,
  Star,
  RotateCcw,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Game Modes ---
type GameMode = 'home' | 'dictation' | 'pronunciation' | 'quiz' | 'dashboard';

export default function App() {
  const [mode, setMode] = useState<GameMode>('home');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const { progress, addLearnedWord, addIncorrectWord, updatePronunciationScore, addStars } = useProgress();

  const handleTopicSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    setMode('dictation'); // Default to dictation when topic selected
  };

  const goHome = () => {
    setMode('home');
    setSelectedTopic(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF0] font-sans text-[#2D3436]">
      <header className="bg-white border-b-4 border-[#E4E3E0] p-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={goHome}>
            <div className="bg-yellow-400 p-2 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <BookOpen className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[#2D3436]">SPELLMASTER</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-white border-2 border-black px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-bold">{progress.stars}</span>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setMode('dashboard')}
              className="rounded-full hover:bg-yellow-100"
            >
              <Trophy className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <AnimatePresence mode="wait">
          {mode === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
            >
              <div className="col-span-full mb-4">
                <h2 className="text-3xl font-black mb-2">Pick a Topic! 🚀</h2>
                <p className="text-gray-600 font-medium">What do you want to learn today?</p>
              </div>
              {topics.map((topic) => (
                <div key={topic.id}>
                  <TopicCard 
                    topic={topic} 
                    onClick={() => handleTopicSelect(topic)} 
                  />
                </div>
              ))}
            </motion.div>
          )}

          {mode !== 'home' && mode !== 'dashboard' && selectedTopic && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Button variant="outline" onClick={goHome} className="border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-xl">
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back to Topics
                </Button>
                <div className="flex gap-2">
                  <ModeButton active={mode === 'dictation'} onClick={() => setMode('dictation')} icon={<SpellCheck className="w-4 h-4" />} label="Spell" />
                  <ModeButton active={mode === 'pronunciation'} onClick={() => setMode('pronunciation')} icon={<Mic className="w-4 h-4" />} label="Speak" />
                  <ModeButton active={mode === 'quiz'} onClick={() => setMode('quiz')} icon={<Play className="w-4 h-4" />} label="Quiz" />
                </div>
              </div>

              {mode === 'dictation' && (
                <DictationGame 
                  topic={selectedTopic} 
                  onComplete={(stars) => {
                    addStars(stars);
                    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
                  }}
                  onIncorrect={addIncorrectWord}
                  onCorrect={addLearnedWord}
                />
              )}

              {mode === 'pronunciation' && (
                <PronunciationGame 
                  topic={selectedTopic}
                  onScore={(word, score) => {
                    updatePronunciationScore(word, score);
                    if (score > 80) addStars(5);
                  }}
                />
              )}

              {mode === 'quiz' && (
                <QuizGame 
                  topic={selectedTopic}
                  onComplete={(stars) => {
                    addStars(stars);
                    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
                  }}
                />
              )}
            </div>
          )}

          {mode === 'dashboard' && (
            <Dashboard progress={progress} onBack={goHome} />
          )}
        </AnimatePresence>
      </main>
      <Toaster position="bottom-center" />
    </div>
  );
}

// --- Sub-components ---

function TopicCard({ topic, onClick }: { topic: Topic; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: -1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "cursor-pointer p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all",
        topic.color
      )}
    >
      <div className="text-5xl mb-4">{topic.icon}</div>
      <h3 className="text-xl font-black uppercase tracking-tight">{topic.name}</h3>
      <p className="text-sm font-bold opacity-80">{topic.words.length} words</p>
    </motion.div>
  );
}

function ModeButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <Button
      onClick={onClick}
      className={cn(
        "border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-xl font-bold",
        active ? "bg-yellow-400 text-black hover:bg-yellow-500" : "bg-white text-gray-600 hover:bg-gray-100"
      )}
    >
      {icon}
      <span className="ml-2 hidden sm:inline">{label}</span>
    </Button>
  );
}

// --- Game Logic Components ---

function DictationGame({ topic, onComplete, onIncorrect, onCorrect }: { topic: Topic; onComplete: (stars: number) => void; onIncorrect: (word: string) => void; onCorrect: (word: string) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');
  const [attempts, setAttempts] = useState(0);
  const { speak } = useSpeech();
  const currentWord = topic.words[currentIndex];

  const checkSpelling = () => {
    if (input.toLowerCase().trim() === currentWord.word.toLowerCase()) {
      setFeedback('correct');
      onCorrect(currentWord.word);
      toast.success("Great job! That's correct! 🎉");
      setTimeout(() => {
        if (currentIndex < topic.words.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setInput('');
          setFeedback('none');
          setAttempts(0);
        } else {
          onComplete(20);
          toast.success("Topic Completed! You earned 20 stars! ⭐");
        }
      }, 1500);
    } else {
      setFeedback('incorrect');
      setAttempts(prev => prev + 1);
      onIncorrect(currentWord.word);
      toast.error("Not quite right. Try again! 💪");
    }
  };

  return (
    <Card className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-3xl overflow-hidden">
      <CardHeader className="bg-blue-400 border-b-4 border-black">
        <div className="flex justify-between items-center">
          <CardTitle className="text-2xl font-black text-white uppercase">Listen & Spell</CardTitle>
          <Badge variant="secondary" className="bg-white border-2 border-black font-bold">
            {currentIndex + 1} / {topic.words.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-8 space-y-8 text-center">
        <div className="flex justify-center">
          <Button 
            size="lg" 
            onClick={() => speak(currentWord.word)}
            className="w-24 h-24 rounded-full bg-yellow-400 hover:bg-yellow-500 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <Volume2 className="w-10 h-10 text-black" />
          </Button>
        </div>

        <div className="space-y-4">
          <p className="text-xl font-bold text-gray-500 italic">"{currentWord.meaning_vi}"</p>
          <div className="max-w-xs mx-auto">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && checkSpelling()}
              className={cn(
                "w-full text-3xl font-black text-center p-4 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:outline-none transition-colors",
                feedback === 'correct' ? "bg-green-100 border-green-600" : 
                feedback === 'incorrect' ? "bg-red-100 border-red-600" : "bg-white"
              )}
              placeholder="Type here..."
              autoFocus
            />
          </div>
        </div>

        {attempts >= 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-yellow-50 border-2 border-dashed border-yellow-400 rounded-xl">
            <p className="font-bold text-yellow-700">Hint: The word starts with "{currentWord.word[0]}"</p>
            {attempts >= 3 && <p className="text-sm font-medium mt-1">Correct spelling: <span className="font-black underline">{currentWord.word}</span></p>}
          </motion.div>
        )}

        <Button 
          onClick={checkSpelling}
          className="w-full py-8 text-xl font-black bg-blue-500 hover:bg-blue-600 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-2xl"
        >
          CHECK ANSWER
        </Button>
      </CardContent>
    </Card>
  );
}

function PronunciationGame({ topic, onScore }: { topic: Topic; onScore: (word: string, score: number) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState<number | null>(null);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { speak, startListening, isListening, transcript, error, setTranscript } = useSpeech();
  const currentWord = topic.words[currentIndex];

  useEffect(() => {
    if (transcript) {
      const analyzePronunciation = async () => {
        setIsAnalyzing(true);
        try {
          const result = await getPronunciationFeedback(currentWord.word, transcript);
          setScore(result.score);
          setAiFeedback(result.feedback);
          onScore(currentWord.word, result.score);
          
          if (result.score > 80) {
            toast.success(`Amazing! Score: ${result.score}% 🌟`);
            confetti({ particleCount: 50, spread: 60 });
          } else if (result.score > 50) {
            toast.info(`Good try! Score: ${result.score}% 👍`);
          } else {
            toast.error(`Keep practicing! Score: ${result.score}% 💪`);
          }
        } catch (err) {
          console.error('AI Analysis Error:', err);
          // Fallback to simple logic if API fails
          const target = currentWord.word.toLowerCase().trim();
          const spoken = transcript.toLowerCase().trim();
          let calculatedScore = 0;
          if (spoken === target) calculatedScore = 100;
          else if (spoken.includes(target)) calculatedScore = 70;
          else calculatedScore = 40;
          
          setScore(calculatedScore);
          onScore(currentWord.word, calculatedScore);
        } finally {
          setIsAnalyzing(false);
        }
      };
      
      analyzePronunciation();
    }
  }, [transcript]);

  const nextWord = () => {
    if (currentIndex < topic.words.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setScore(null);
      setAiFeedback(null);
      setTranscript('');
    }
  };

  return (
    <Card className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-3xl overflow-hidden">
      <CardHeader className="bg-purple-400 border-b-4 border-black">
        <CardTitle className="text-2xl font-black text-white uppercase">Speak & Score</CardTitle>
      </CardHeader>
      <CardContent className="p-8 space-y-8 text-center">
        <div className="space-y-2">
          <h3 className="text-5xl font-black tracking-tight">{currentWord.word}</h3>
          <p className="text-xl font-bold text-purple-600">{currentWord.ipa}</p>
          <p className="text-gray-500 italic">"{currentWord.meaning_vi}"</p>
        </div>

        <div className="flex justify-center gap-6">
          <div className="space-y-2">
            <Button 
              variant="outline"
              size="lg" 
              onClick={() => speak(currentWord.word)}
              className="w-20 h-20 rounded-full border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <Volume2 className="w-8 h-8" />
            </Button>
            <p className="text-xs font-bold uppercase">Listen</p>
          </div>

          <div className="space-y-2">
            <Button 
              size="lg" 
              onClick={startListening}
              disabled={isListening}
              className={cn(
                "w-20 h-20 rounded-full border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all",
                isListening ? "bg-red-500 animate-pulse" : "bg-green-500 hover:bg-green-600"
              )}
            >
              <Mic className="w-8 h-8 text-white" />
            </Button>
            <p className="text-xs font-bold uppercase">{isListening ? "Listening..." : "Speak"}</p>
          </div>
        </div>

        {isAnalyzing && (
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-bold text-blue-600 uppercase">Analyzing with AI...</p>
          </div>
        )}

        {score !== null && !isAnalyzing && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-4">
            <div className="text-6xl font-black text-blue-600">{score}%</div>
            <p className="font-bold text-gray-600">You said: <span className="text-black underline">"{transcript}"</span></p>
            {aiFeedback && (
              <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-2xl">
                <p className="font-bold text-blue-700 italic">" {aiFeedback} "</p>
              </div>
            )}
            <Progress value={score} className="h-4 border-2 border-black" />
            
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => { setScore(null); setTranscript(''); }} className="flex-1 border-2 border-black rounded-xl font-bold">
                <RotateCcw className="mr-2 w-4 h-4" /> Try Again
              </Button>
              <Button onClick={nextWord} className="flex-1 bg-blue-500 border-2 border-black rounded-xl font-bold">
                Next Word
              </Button>
            </div>
          </motion.div>
        )}

        {error && <p className="text-red-500 font-bold">Error: {error}</p>}
      </CardContent>
    </Card>
  );
}

function generateFakeSpellings(word: string): string[] {
  const fakes = new Set<string>();
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  
  // Safety break to avoid infinite loop
  let attempts = 0;
  while (fakes.size < 3 && attempts < 50) {
    attempts++;
    let fake = word.toLowerCase();
    const strategy = Math.floor(Math.random() * 5);
    
    if (strategy === 0 && fake.length > 1) {
      // Swap adjacent
      const i = Math.floor(Math.random() * (fake.length - 1));
      const chars = fake.split('');
      [chars[i], chars[i+1]] = [chars[i+1], chars[i]];
      fake = chars.join('');
    } else if (strategy === 1) {
      // Replace vowel
      const vowelIndices = [];
      for (let i = 0; i < fake.length; i++) {
        if (vowels.includes(fake[i])) vowelIndices.push(i);
      }
      if (vowelIndices.length > 0) {
        const i = vowelIndices[Math.floor(Math.random() * vowelIndices.length)];
        const newVowel = vowels[Math.floor(Math.random() * vowels.length)];
        const chars = fake.split('');
        chars[i] = newVowel;
        fake = chars.join('');
      }
    } else if (strategy === 2) {
      // Double a letter
      const i = Math.floor(Math.random() * fake.length);
      fake = fake.slice(0, i) + fake[i] + fake.slice(i);
    } else if (strategy === 3 && fake.length > 3) {
      // Remove a letter
      const i = Math.floor(Math.random() * fake.length);
      fake = fake.slice(0, i) + fake.slice(i + 1);
    } else {
      // Common phonetic swaps
      if (fake.includes('s')) fake = fake.replace('s', 'ss');
      else if (fake.includes('c')) fake = fake.replace('c', 'k');
      else if (fake.includes('k')) fake = fake.replace('k', 'c');
      else if (fake.includes('ph')) fake = fake.replace('ph', 'f');
      else {
        // Fallback: just add a random letter
        fake = fake + String.fromCharCode(97 + Math.floor(Math.random() * 26));
      }
    }
    
    if (fake !== word.toLowerCase()) {
      fakes.add(fake);
    }
  }
  
  // If we couldn't generate enough unique fakes, add some random ones
  while (fakes.size < 3) {
    fakes.add(word.toLowerCase() + String.fromCharCode(97 + fakes.size));
  }
  
  return Array.from(fakes);
}

function QuizGame({ topic, onComplete }: { topic: Topic; onComplete: (stars: number) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const { speak } = useSpeech();
  const currentWord = topic.words[currentIndex];

  useEffect(() => {
    // Generate 3 fake spellings for the current word
    const fakes = generateFakeSpellings(currentWord.word);
    const allOptions = [...fakes, currentWord.word.toLowerCase()].sort(() => 0.5 - Math.random());
    setOptions(allOptions);
    setSelected(null);
    setIsCorrect(null);
  }, [currentIndex, currentWord.word]);

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    const correct = option === currentWord.word;
    setIsCorrect(correct);
    
    if (correct) {
      toast.success("Correct! 🎯");
      setTimeout(() => {
        if (currentIndex < topic.words.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          onComplete(15);
        }
      }, 1500);
    } else {
      toast.error("Oops! Try another one.");
    }
  };

  return (
    <Card className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-3xl overflow-hidden">
      <CardHeader className="bg-orange-400 border-b-4 border-black">
        <CardTitle className="text-2xl font-black text-white uppercase">Spelling Quiz</CardTitle>
      </CardHeader>
      <CardContent className="p-8 space-y-8 text-center">
        <div className="flex justify-center">
          <Button 
            size="lg" 
            onClick={() => speak(currentWord.word)}
            className="w-24 h-24 rounded-full bg-white hover:bg-gray-100 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <Volume2 className="w-10 h-10 text-black" />
          </Button>
        </div>

        <p className="text-xl font-bold text-gray-600 italic">"Which word did you hear?"</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {options.map((option) => (
            <Button
              key={option}
              onClick={() => handleSelect(option)}
              className={cn(
                "py-8 text-xl font-black border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-2xl transition-all",
                selected === option ? (isCorrect ? "bg-green-500 text-white" : "bg-red-500 text-white") : "bg-white text-black hover:bg-yellow-100"
              )}
            >
              {option}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function Dashboard({ progress, onBack }: { progress: any; onBack: () => void }) {
  const totalWords = topics.reduce((acc, t) => acc + t.words.length, 0);
  const learnedCount = progress.learnedWords.length;
  const accuracy = totalWords > 0 ? Math.round((learnedCount / totalWords) * 100) : 0;
  
  const weakWords = Object.entries(progress.incorrectWords)
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 5);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black">My Progress 🏆</h2>
        <Button variant="outline" onClick={onBack} className="border-2 border-black rounded-xl font-bold">
          Back
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Words Learned" value={learnedCount} total={totalWords} color="bg-blue-100" icon={<BookOpen className="text-blue-600" />} />
        <StatCard label="Accuracy" value={`${accuracy}%`} color="bg-green-100" icon={<CheckCircle2 className="text-green-600" />} />
        <StatCard label="Stars Earned" value={progress.stars} color="bg-yellow-100" icon={<Star className="text-yellow-600 fill-yellow-600" />} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader>
            <CardTitle className="font-black">Weak Words ⚡</CardTitle>
            <CardDescription className="font-medium">Words you need to practice more</CardDescription>
          </CardHeader>
          <CardContent>
            {weakWords.length > 0 ? (
              <div className="space-y-3">
                {weakWords.map(([word, count]) => (
                  <div key={word} className="flex justify-between items-center p-3 bg-red-50 border-2 border-red-200 rounded-xl">
                    <span className="font-black uppercase">{word}</span>
                    <Badge variant="destructive" className="rounded-full">{count} mistakes</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 font-medium">No weak words yet. Keep learning!</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-4 border-black rounded-3xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <CardHeader>
            <CardTitle className="font-black">Recent Achievements 🏅</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AchievementItem 
              unlocked={learnedCount >= 10} 
              title="Beginner Speller" 
              desc="Learn 10 words" 
            />
            <AchievementItem 
              unlocked={progress.stars >= 100} 
              title="Star Collector" 
              desc="Earn 100 stars" 
            />
            <AchievementItem 
              unlocked={accuracy >= 50} 
              title="Halfway There" 
              desc="Reach 50% accuracy" 
            />
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value, total, color, icon }: { label: string; value: string | number; total?: number; color: string; icon: React.ReactNode }) {
  return (
    <div className={cn("p-6 rounded-3xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", color)}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-white rounded-xl border-2 border-black">{icon}</div>
        {total && <span className="text-xs font-black opacity-60">TOTAL: {total}</span>}
      </div>
      <div className="text-4xl font-black mb-1">{value}</div>
      <div className="text-sm font-bold uppercase tracking-wider opacity-70">{label}</div>
    </div>
  );
}

function AchievementItem({ unlocked, title, desc }: { unlocked: boolean; title: string; desc: string }) {
  return (
    <div className={cn(
      "flex items-center gap-4 p-3 rounded-2xl border-2 transition-all",
      unlocked ? "bg-green-50 border-green-500" : "bg-gray-50 border-gray-200 opacity-50 grayscale"
    )}>
      <div className={cn(
        "p-2 rounded-full border-2",
        unlocked ? "bg-green-500 border-black text-white" : "bg-gray-200 border-gray-300"
      )}>
        <Trophy className="w-5 h-5" />
      </div>
      <div>
        <div className="font-black text-sm">{title}</div>
        <div className="text-xs font-medium text-gray-500">{desc}</div>
      </div>
      {unlocked && <CheckCircle2 className="ml-auto w-5 h-5 text-green-600" />}
    </div>
  );
}
