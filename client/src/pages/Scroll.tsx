import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Heart, MessageCircle, Share2, Loader2, Eye, Sparkles, Home } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";

interface FeedItem {
  id: string;
  type: "text" | "image" | "glitch" | "stats" | "choice";
  content: string;
  likes?: number;
  views?: number;
  comments?: number;
  timestamp: number;
  choices?: any[];
}

const SCROLL_PROMPTS = [
  "You are scrolling through an infinite feed. Each post is a fragment of digital consciousness. Generate a cryptic, philosophical micro-post about identity in the digital age. 1-2 sentences max. Make it feel like a TikTok caption or Twitter post.",
  "Generate a short, punchy statement about how algorithms shape reality. Make it sound like it could go viral. 1-2 sentences.",
  "Create a brief, unsettling observation about deepfakes and authenticity. TikTok style, very short.",
  "Write a micro-post about living in a simulation. Make it relatable and slightly existential. 1-2 sentences.",
  "Generate a quick thought about AI consciousness. Make it feel like a hot take. Very brief.",
  "Create a short post about the hyperreal - things that feel more real than reality. Social media style.",
  "Write a brief statement about digital identity vs real identity. Make it provocative. 1-2 sentences max.",
  "Generate a micro-post about the echo chamber effect. Short and shareable.",
];

export default function Scroll() {
  const { user, loading: authLoading } = useAuth();
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastItemRef = useRef<HTMLDivElement>(null);
  const generateCount = useRef(0);
  const [, setLocation] = useLocation();

  const getNarrationMutation = trpc.narrative.getNarration.useMutation();

  useEffect(() => {
    if (user && feedItems.length === 0) {
      initializeFeed();
    }
  }, [user]);

  useEffect(() => {
    if (autoScroll && lastItemRef.current) {
      lastItemRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [feedItems, autoScroll]);

  useEffect(() => {
    if (!user || !autoScroll) return;

    const interval = setInterval(() => {
      generateNextItem();
    }, 3000); // New item every 3 seconds

    return () => clearInterval(interval);
  }, [user, autoScroll, feedItems.length]);

  const initializeFeed = () => {
    const welcomeItems: FeedItem[] = [
      {
        id: "welcome-1",
        type: "text",
        content: "Welcome to the hyperreal feed 🌀",
        likes: 1337,
        views: 42069,
        comments: 256,
        timestamp: Date.now(),
      },
      {
        id: "welcome-2",
        type: "stats",
        content: "You are one of 8 billion digital consciousnesses",
        likes: 999999,
        views: 999999,
        timestamp: Date.now() + 1,
      },
      {
        id: "welcome-3",
        type: "glitch",
        content: "REALITY.EXE HAS STOPPED RESPONDING",
        likes: 404,
        views: 404,
        timestamp: Date.now() + 2,
      },
    ];
    setFeedItems(welcomeItems);
    
    setTimeout(() => generateNextItem(), 2000);
  };

  const generateNextItem = async () => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    generateCount.current += 1;

    try {
      // Every 5th item is a choice point
      if (generateCount.current % 5 === 0) {
        const result = await getNarrationMutation.mutateAsync({ 
          sceneId: "act1_intro" 
        });
        
        const choiceItem: FeedItem = {
          id: `choice-${Date.now()}`,
          type: "choice",
          content: result.narration.substring(0, 150) + "...",
          choices: result.choices,
          timestamp: Date.now(),
        };
        
        setFeedItems(prev => [...prev, choiceItem]);
      } else {
        // Generate random micro-content
        const randomPrompt = SCROLL_PROMPTS[Math.floor(Math.random() * SCROLL_PROMPTS.length)];
        
        // Simulate AI generation with random content
        const types: FeedItem["type"][] = ["text", "glitch", "stats"];
        const randomType = types[Math.floor(Math.random() * types.length)];
        
        const newItem: FeedItem = {
          id: `item-${Date.now()}`,
          type: randomType,
          content: await generateMicroContent(randomPrompt),
          likes: Math.floor(Math.random() * 10000),
          views: Math.floor(Math.random() * 50000),
          comments: Math.floor(Math.random() * 500),
          timestamp: Date.now(),
        };
        
        setFeedItems(prev => [...prev, newItem]);
      }
    } catch (error) {
      console.error("Failed to generate item:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateMicroContent = async (prompt: string): Promise<string> => {
    // Fallback content for rapid generation
    const fallbacks = [
      "your digital footprint is more real than your shadow",
      "the algorithm knows you better than you know yourself",
      "every selfie is a deepfake of who you wish you were",
      "we're all NPCs in someone else's simulation",
      "authenticity is just another filter",
      "your feed is a mirror reflecting a mirror reflecting a mirror",
      "the most viral content is the most artificial",
      "reality is just consensus hallucination with better graphics",
      "you're not doomscrolling, you're reality-checking",
      "the hyperreal is more addictive than the real",
    ];
    
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  };

  const handleChoice = (choice: any) => {
    setAutoScroll(false);
    const responseItem: FeedItem = {
      id: `response-${Date.now()}`,
      type: "text",
      content: `You chose: ${choice.text}`,
      likes: Math.floor(Math.random() * 1000),
      views: Math.floor(Math.random() * 5000),
      timestamp: Date.now(),
    };
    setFeedItems(prev => [...prev, responseItem]);
    
    setTimeout(() => setAutoScroll(true), 3000);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="max-w-2xl w-full space-y-6 text-center">
          <Sparkles className="w-16 h-16 text-accent mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-accent mb-4">
            SCROLL MODE
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Infinite hyperreal feed awaits
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = getLoginUrl()}
            className="font-mono"
          >
            ENTER THE FEED
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <div 
        ref={containerRef}
        className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        
        {feedItems.map((item, idx) => (
          <div
            key={item.id}
            ref={idx === feedItems.length - 1 ? lastItemRef : null}
            className="h-screen snap-start flex items-center justify-center relative"
          >
            <FeedItemComponent item={item} onChoice={handleChoice} />
          </div>
        ))}

        {isGenerating && (
          <div className="h-screen snap-start flex items-center justify-center">
            <Loader2 className="w-12 h-12 animate-spin text-accent" />
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setLocation("/")}
          className="font-mono"
        >
          <Home className="w-4 h-4" />
        </Button>
        <Button
          size="sm"
          variant={autoScroll ? "default" : "outline"}
          onClick={() => setAutoScroll(!autoScroll)}
          className="font-mono"
        >
          {autoScroll ? "PAUSE" : "RESUME"}
        </Button>
      </div>
    </div>
  );
}

function FeedItemComponent({ item, onChoice }: { item: FeedItem; onChoice: (choice: any) => void }) {
  const [liked, setLiked] = useState(false);

  if (item.type === "choice" && item.choices) {
    return (
      <div className="w-full max-w-md p-6 space-y-4">
        <div className="bg-card/80 backdrop-blur-lg border border-accent/30 rounded-lg p-6 space-y-4">
          <p className="text-foreground text-lg leading-relaxed">{item.content}</p>
          <div className="space-y-2">
            {item.choices.map((choice: any, idx: number) => (
              <button
                key={idx}
                onClick={() => onChoice(choice)}
                className="block w-full text-left px-4 py-3 bg-accent/10 hover:bg-accent/20 border border-accent/30 hover:border-accent rounded-lg transition-all text-accent font-medium"
              >
                {choice.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const glitchClass = item.type === "glitch" ? "glitch" : "";
  const textColor = item.type === "glitch" ? "text-destructive" : item.type === "stats" ? "text-secondary" : "text-foreground";

  return (
    <div className="w-full max-w-md p-6">
      <div className="bg-card/80 backdrop-blur-lg border border-border rounded-lg p-6 space-y-4">
        <p 
          className={`text-2xl font-bold leading-relaxed ${textColor} ${glitchClass}`}
          data-text={item.content}
        >
          {item.content}
        </p>

        {/* Engagement metrics */}
        <div className="flex items-center justify-between text-muted-foreground text-sm">
          <button 
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-2 transition-colors ${liked ? 'text-destructive' : 'hover:text-foreground'}`}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            <span>{item.likes?.toLocaleString() || 0}</span>
          </button>
          
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            <span>{item.comments?.toLocaleString() || 0}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            <span>{item.views?.toLocaleString() || 0}</span>
          </div>
          
          <button className="hover:text-foreground transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
