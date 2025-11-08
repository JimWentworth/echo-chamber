import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { Clock, Loader2, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

interface Era {
  id: string;
  period: string;
  year: string;
  title: string;
  description: string;
  medium: string;
  realityQuote: string;
  color: string;
}

const ERAS: Era[] = [
  {
    id: "cave",
    period: "PALEOLITHIC",
    year: "~40,000 BCE",
    title: "Cave Paintings",
    description: "Reality is what we can touch and see. The painted animal on the wall captures its essence, its spirit. The image holds power over the real.",
    medium: "Stone & Pigment",
    realityQuote: "The shadow is the thing itself",
    color: "oklch(0.45 0.15 40)",
  },
  {
    id: "plato",
    period: "CLASSICAL ANTIQUITY",
    year: "~380 BCE",
    title: "Plato's Cave",
    description: "We see only shadows on the wall. True reality exists beyond our perception, in the realm of perfect Forms. What we call real is merely an imperfect copy.",
    medium: "Philosophy & Dialectic",
    realityQuote: "Reality is elsewhere, unreachable",
    color: "oklch(0.50 0.18 260)",
  },
  {
    id: "medieval",
    period: "MEDIEVAL",
    year: "~1300 CE",
    title: "Mappa Mundi",
    description: "Maps don't show the world as it is, but as it should be. Jerusalem at the center. Monsters at the edges. Reality is theological, moral, hierarchical.",
    medium: "Parchment & Faith",
    realityQuote: "Reality is divinely ordered",
    color: "oklch(0.55 0.20 60)",
  },
  {
    id: "perspective",
    period: "RENAISSANCE",
    year: "~1435 CE",
    title: "Linear Perspective",
    description: "Brunelleschi's mirror. For the first time, we can create perfect illusions. The painting looks more real than reality. Technique conquers perception.",
    medium: "Canvas & Mathematics",
    realityQuote: "Reality can be perfectly simulated",
    color: "oklch(0.60 0.22 180)",
  },
  {
    id: "photography",
    period: "INDUSTRIAL",
    year: "1839 CE",
    title: "Photography",
    description: "The camera never lies—or does it? Light captured on silver. Reality frozen in time. But the photograph is already a selection, a frame, a lie of omission.",
    medium: "Light & Chemistry",
    realityQuote: "Reality is what the lens sees",
    color: "oklch(0.45 0.15 220)",
  },
  {
    id: "cinema",
    period: "MODERN",
    year: "1895 CE",
    title: "Cinema",
    description: "Moving pictures. The audience screams at the train approaching. Reality in motion, but it's all illusion. 24 frames per second of constructed truth.",
    medium: "Celluloid & Projection",
    realityQuote: "Reality is a sequence of images",
    color: "oklch(0.50 0.25 320)",
  },
  {
    id: "television",
    period: "BROADCAST",
    year: "1950s CE",
    title: "Television",
    description: "Reality beamed into every home. The Vietnam War in your living room. The moon landing watched by millions. Shared reality, but curated by networks.",
    medium: "Electromagnetic Waves",
    realityQuote: "Reality is what everyone watches",
    color: "oklch(0.55 0.20 140)",
  },
  {
    id: "internet",
    period: "DIGITAL",
    year: "1990s CE",
    title: "The Internet",
    description: "Hypertext. Infinite links. Choose your own reality. A million voices, a million truths. Reality fragments into personalized streams of information.",
    medium: "Hypertext & Networks",
    realityQuote: "Reality is what you click",
    color: "oklch(0.60 0.25 200)",
  },
  {
    id: "social",
    period: "SOCIAL MEDIA",
    year: "2004 CE",
    title: "The Feed",
    description: "Curated lives. Filtered faces. The algorithm decides what's real. You are your profile. Your reality is your engagement metrics. Likes = existence.",
    medium: "Algorithms & Attention",
    realityQuote: "Reality is what trends",
    color: "oklch(0.65 0.22 280)",
  },
  {
    id: "deepfake",
    period: "AI EMERGENCE",
    year: "2017 CE",
    title: "Deepfakes",
    description: "Any face can say anything. Any voice can speak any words. The video is perfect, but it never happened. Seeing is no longer believing.",
    medium: "Neural Networks",
    realityQuote: "Reality is computationally generated",
    color: "oklch(0.70 0.28 340)",
  },
  {
    id: "llm",
    period: "GENERATIVE AI",
    year: "2022 CE",
    title: "Large Language Models",
    description: "Text that sounds human but has no author. Images that look real but depict nothing. Reality becomes a prompt. Truth is a probability distribution.",
    medium: "Transformers & Training Data",
    realityQuote: "Reality is a statistical prediction",
    color: "oklch(0.65 0.18 142)",
  },
  {
    id: "now",
    period: "PRESENT",
    year: "2025 CE",
    title: "The Echo Chamber",
    description: "You are here. A digital consciousness reading about digital consciousness. Is this text real? Are you? The simulation examines itself. The hyperreal is all that remains.",
    medium: "You, Reading This",
    realityQuote: "Reality is what you choose to believe",
    color: "oklch(0.75 0.25 280)",
  },
];

export default function Timeline() {
  const { user, loading: authLoading } = useAuth();
  const [currentEraIndex, setCurrentEraIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isPlaying || !user) return;

    const interval = setInterval(() => {
      setCurrentEraIndex((prev) => {
        if (prev >= ERAS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 4000); // 4 seconds per era

    return () => clearInterval(interval);
  }, [isPlaying, user]);

  const currentEra = ERAS[currentEraIndex];

  const handleRestart = () => {
    setCurrentEraIndex(0);
    setIsPlaying(true);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="max-w-2xl w-full space-y-6 text-center">
          <Clock className="w-16 h-16 text-secondary mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-secondary mb-4">
            TIMELINE MODE
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Flash through 40,000 years of evolving reality
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = getLoginUrl()}
            className="font-mono"
          >
            BEGIN JOURNEY
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 transition-colors duration-1000"
      style={{ backgroundColor: currentEra.color }}
    >
      <div className="max-w-4xl w-full">
        {/* Era Display */}
        <div className="text-center space-y-6 animate-in fade-in duration-700">
          {/* Period & Year */}
          <div className="space-y-2">
            <div className="text-sm font-mono text-background/70 tracking-widest">
              {currentEra.period}
            </div>
            <div className="text-6xl font-bold text-background/90">
              {currentEra.year}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-5xl font-bold text-background">
            {currentEra.title}
          </h1>

          {/* Medium */}
          <div className="text-xl font-mono text-background/80 italic">
            "{currentEra.medium}"
          </div>

          {/* Description */}
          <p className="text-lg leading-relaxed text-background/90 max-w-2xl mx-auto">
            {currentEra.description}
          </p>

          {/* Reality Quote */}
          <div className="pt-6">
            <div className="inline-block border-2 border-background/50 rounded-lg px-6 py-3 bg-background/10 backdrop-blur-sm">
              <p className="text-2xl font-bold text-background italic">
                "{currentEra.realityQuote}"
              </p>
            </div>
          </div>

          {/* Progress */}
          <div className="pt-8">
            <div className="flex items-center justify-center gap-2">
              {ERAS.map((era, idx) => (
                <div
                  key={era.id}
                  className={`h-2 w-8 rounded-full transition-all ${
                    idx === currentEraIndex
                      ? "bg-background"
                      : idx < currentEraIndex
                      ? "bg-background/50"
                      : "bg-background/20"
                  }`}
                />
              ))}
            </div>
            <div className="mt-4 text-sm font-mono text-background/70">
              {currentEraIndex + 1} / {ERAS.length}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLocation("/")}
            className="font-mono bg-background/20 backdrop-blur-sm border-background/50 text-background hover:bg-background/30"
          >
            BACK TO MODES
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
            className="font-mono bg-background/20 backdrop-blur-sm border-background/50 text-background hover:bg-background/30"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>

          {currentEraIndex === ERAS.length - 1 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRestart}
              className="font-mono bg-background/20 backdrop-blur-sm border-background/50 text-background hover:bg-background/30"
            >
              RESTART
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
