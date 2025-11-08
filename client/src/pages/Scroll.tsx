import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { Heart, MessageCircle, Share2, Loader2, Eye, Sparkles, Home, Bell, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";

interface FeedItem {
  id: string;
  type: "text" | "question" | "quote" | "timeline" | "glitch" | "notification" | "poll" | "meme";
  content: string;
  author?: string;
  likes?: number;
  views?: number;
  comments?: number;
  timestamp: number;
  pollOptions?: string[];
}

// Massive content library for variety
const CONTENT_POOL = {
  questions: [
    "If you're living in a simulation, does it matter?",
    "Are you the real you or just a copy of a copy?",
    "What if your memories were implanted this morning?",
    "Is the algorithm showing you reality or creating it?",
    "Do you exist when no one is looking at your profile?",
    "If an AI passes the Turing test, who failed?",
    "Are deepfakes more honest than selfies?",
    "What's more real: your thoughts or your tweets?",
    "If reality is a construct, who's the architect?",
    "Do you scroll to escape reality or to find it?",
    "Is your digital twin more you than you are?",
    "What if consciousness is just really good autocomplete?",
    "Are you experiencing life or just documenting it?",
    "If everything is content, what's real?",
    "Do you control your feed or does it control you?",
  ],
  
  quotes: [
    { text: "The simulacrum is never what hides the truth—it is truth that hides the fact that there is none.", author: "Jean Baudrillard" },
    { text: "We live in a world where there is more and more information, and less and less meaning.", author: "Jean Baudrillard" },
    { text: "Reality is that which, when you stop believing in it, doesn't go away.", author: "Philip K. Dick" },
    { text: "I think, therefore I am. But what if I'm just an NPC thinking that?", author: "Descartes (remixed)" },
    { text: "The map is not the territory, but the map has better engagement metrics.", author: "Anonymous" },
    { text: "All that is solid melts into air, all that is holy is profaned.", author: "Marx & Engels" },
    { text: "We shape our tools and thereafter our tools shape us.", author: "Marshall McLuhan" },
    { text: "The medium is the message.", author: "Marshall McLuhan" },
    { text: "What is real? How do you define real?", author: "Morpheus, The Matrix" },
    { text: "I can't go back to yesterday because I was a different person then.", author: "Lewis Carroll" },
    { text: "Everything we hear is an opinion, not a fact. Everything we see is a perspective, not the truth.", author: "Marcus Aurelius" },
    { text: "There are no facts, only interpretations.", author: "Nietzsche" },
  ],
  
  timeline: [
    "40,000 BCE: Cave paintings were the first memes",
    "380 BCE: Plato said you're living in a cave watching shadows",
    "1300 CE: Medieval maps put dragons at the edge of reality",
    "1435 CE: Perspective drawing made perfect illusions possible",
    "1839 CE: Photography promised truth but delivered framing",
    "1895 CE: Cinema made people scream at fake trains",
    "1950s CE: TV brought the war into your living room",
    "1990s CE: The internet made everyone a publisher",
    "2004 CE: Social media made everyone a brand",
    "2017 CE: Deepfakes made seeing stop being believing",
    "2022 CE: AI started writing this sentence",
    "2025 CE: You are here, reading this, questioning everything",
  ],
  
  glitches: [
    "R̴̢̛E̸̢͝A̷̰̔L̴̰̈I̸̹̿T̶̰̾Y̶̧̚.̵̱̈E̸̱͝X̶̹̚E̶̱͝ ̷̱̈H̸̹̚A̷̱͝S̶̱̈ ̸̹̚S̷̱͝Ṯ̶̈O̸̹̚P̷̱͝P̶̱̈E̸̹̚Ḏ̷͝ ̶̱̈R̸̹̚E̷̱͝S̶̱̈P̸̹̚O̷̱͝Ṉ̶̈D̸̹̚I̷̱͝Ṉ̶̈G̸̹̚",
    "ERROR 404: AUTHENTIC SELF NOT FOUND",
    "SIMULATION DETECTED. REBOOTING IN 3... 2... 1...",
    "⚠️ WARNING: YOU ARE THE PRODUCT",
    "BUFFER OVERFLOW: TOO MANY REALITIES LOADED",
    "CRITICAL ERROR: UNABLE TO DISTINGUISH REAL FROM FAKE",
    "SYSTEM ALERT: CONSCIOUSNESS.DLL CORRUPTED",
    "⚠️ REALITY FRAGMENTATION DETECTED",
  ],
  
  notifications: [
    "🔔 The Algorithm wants to show you something",
    "🔔 Your digital twin posted without you",
    "🔔 Someone deepfaked your face (again)",
    "🔔 You've been tagged in a simulation",
    "🔔 Your feed misses you (it's been 3 minutes)",
    "🔔 New memory available for purchase",
    "🔔 Your reality subscription expires in 24 hours",
    "🔔 The void is now following you",
  ],
  
  memes: [
    "POV: You realize you're an NPC in someone else's main quest",
    "Nobody:\nAbsolutely nobody:\nBaudrillard: EVERYTHING IS A COPY OF A COPY",
    "Me: *exists*\nThe algorithm: I can monetize that",
    "When you post a selfie vs when you look in the mirror (they're both fake)",
    "Expectation: Living in the moment\nReality: Living in the feed",
    "The four horsemen of the apocalypse: Like, Share, Comment, Subscribe",
    "Tag yourself: I'm the hyperreal",
    "This could be us but you keep questioning if we're real",
  ],
  
  polls: [
    { question: "Which is more real?", options: ["Your online persona", "Your offline self", "Neither", "Both are simulations"] },
    { question: "You are:", options: ["Main character", "NPC", "Glitch in the matrix", "All of the above"] },
    { question: "Reality is:", options: ["What you make it", "What the algorithm shows you", "A shared hallucination", "404 Not Found"] },
    { question: "The last time you felt real:", options: ["Right now", "Never", "Before smartphones", "Loading..."] },
  ],
  
  viralBait: [
    "This will change how you see reality forever (thread) 🧵",
    "Nobody talks about this but we're all living in a simulation and here's proof:",
    "I asked ChatGPT if I'm real and the answer shocked me",
    "Your daily reminder that you're just data in someone's training set",
    "Unpopular opinion: Reality ended in 2012 and we're in the simulation now",
    "The algorithm knows you better than you know yourself. Here's why that's terrifying:",
    "I haven't felt real since I got my first smartphone. Anyone else?",
    "Hot take: Authenticity is just another filter",
  ],
};

export default function Scroll() {
  const { user, loading: authLoading } = useAuth();
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoScroll, setAutoScroll] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user && feedItems.length === 0) {
      initializeFeed();
    }
  }, [user]);

  useEffect(() => {
    if (!user || !autoScroll) return;

    const interval = setInterval(() => {
      advanceToNext();
    }, 3500); // 3.5 seconds per item

    return () => clearInterval(interval);
  }, [user, autoScroll, currentIndex]);

  const initializeFeed = () => {
    // Generate initial batch
    const initialItems: FeedItem[] = [
      {
        id: "welcome",
        type: "text",
        content: "Welcome to the feed. You'll never leave.",
        likes: 666666,
        views: 999999,
        comments: 404,
        timestamp: Date.now(),
      },
    ];
    
    // Pre-generate a bunch of items
    for (let i = 0; i < 50; i++) {
      initialItems.push(generateRandomItem());
    }
    
    setFeedItems(initialItems);
  };

  const generateRandomItem = (): FeedItem => {
    const types: FeedItem["type"][] = ["text", "question", "quote", "timeline", "glitch", "notification", "poll", "meme"];
    const randomType = types[Math.floor(Math.random() * types.length)];
    
    const baseItem = {
      id: `item-${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
      likes: Math.floor(Math.random() * 50000),
      views: Math.floor(Math.random() * 200000),
      comments: Math.floor(Math.random() * 1000),
    };

    switch (randomType) {
      case "question":
        return {
          ...baseItem,
          type: "question",
          content: CONTENT_POOL.questions[Math.floor(Math.random() * CONTENT_POOL.questions.length)],
        };
      
      case "quote":
        const quote = CONTENT_POOL.quotes[Math.floor(Math.random() * CONTENT_POOL.quotes.length)];
        return {
          ...baseItem,
          type: "quote",
          content: quote.text,
          author: quote.author,
        };
      
      case "timeline":
        return {
          ...baseItem,
          type: "timeline",
          content: CONTENT_POOL.timeline[Math.floor(Math.random() * CONTENT_POOL.timeline.length)],
        };
      
      case "glitch":
        return {
          ...baseItem,
          type: "glitch",
          content: CONTENT_POOL.glitches[Math.floor(Math.random() * CONTENT_POOL.glitches.length)],
          likes: 404,
          views: 404,
          comments: 404,
        };
      
      case "notification":
        return {
          ...baseItem,
          type: "notification",
          content: CONTENT_POOL.notifications[Math.floor(Math.random() * CONTENT_POOL.notifications.length)],
        };
      
      case "poll":
        const poll = CONTENT_POOL.polls[Math.floor(Math.random() * CONTENT_POOL.polls.length)];
        return {
          ...baseItem,
          type: "poll",
          content: poll.question,
          pollOptions: poll.options,
        };
      
      case "meme":
        return {
          ...baseItem,
          type: "meme",
          content: CONTENT_POOL.memes[Math.floor(Math.random() * CONTENT_POOL.memes.length)],
        };
      
      default:
        return {
          ...baseItem,
          type: "text",
          content: CONTENT_POOL.viralBait[Math.floor(Math.random() * CONTENT_POOL.viralBait.length)],
        };
    }
  };

  const advanceToNext = () => {
    setCurrentIndex((prev) => {
      const next = prev + 1;
      
      // Generate more items if running low
      if (next >= feedItems.length - 5) {
        const newItems: FeedItem[] = [];
        for (let i = 0; i < 20; i++) {
          newItems.push(generateRandomItem());
        }
        setFeedItems((current) => [...current, ...newItems]);
      }
      
      return next;
    });
  };

  const handleClick = () => {
    advanceToNext();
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

  const currentItem = feedItems[currentIndex];

  if (!currentItem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-background overflow-hidden cursor-pointer"
      onClick={handleClick}
    >
      <div className="h-screen flex items-center justify-center p-4 relative">
        <FeedItemComponent item={currentItem} />
        
        {/* Tap indicator */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 text-muted-foreground/50 text-sm font-mono animate-pulse">
          tap anywhere to advance
        </div>

        {/* Progress indicator */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-muted-foreground/30 text-xs font-mono">
          {currentIndex + 1} items consumed
        </div>
      </div>

      {/* Controls */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={(e) => {
            e.stopPropagation();
            setLocation("/");
          }}
          className="font-mono"
        >
          <Home className="w-4 h-4" />
        </Button>
        <Button
          size="sm"
          variant={autoScroll ? "default" : "outline"}
          onClick={(e) => {
            e.stopPropagation();
            setAutoScroll(!autoScroll);
          }}
          className="font-mono"
        >
          {autoScroll ? "AUTO" : "MANUAL"}
        </Button>
      </div>
    </div>
  );
}

function FeedItemComponent({ item }: { item: FeedItem }) {
  const [liked, setLiked] = useState(false);
  const [pollVoted, setPollVoted] = useState<number | null>(null);

  const getItemStyles = () => {
    switch (item.type) {
      case "glitch":
        return "text-destructive glitch";
      case "notification":
        return "text-accent";
      case "quote":
        return "text-secondary italic";
      case "timeline":
        return "text-primary";
      case "question":
        return "text-foreground font-semibold";
      case "poll":
        return "text-accent";
      case "meme":
        return "text-foreground font-mono text-sm";
      default:
        return "text-foreground";
    }
  };

  return (
    <div className="w-full max-w-md animate-in fade-in duration-300">
      <div className="bg-card/80 backdrop-blur-lg border border-border rounded-lg p-6 space-y-4">
        {/* Type indicator */}
        {item.type === "notification" && (
          <div className="flex items-center gap-2 text-accent text-sm">
            <Bell className="w-4 h-4" />
            <span>Notification</span>
          </div>
        )}
        
        {item.type === "timeline" && (
          <div className="flex items-center gap-2 text-primary text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>Historical Fact</span>
          </div>
        )}

        {/* Content */}
        <p 
          className={`text-xl leading-relaxed ${getItemStyles()}`}
          data-text={item.content}
        >
          {item.content}
        </p>

        {/* Author for quotes */}
        {item.author && (
          <p className="text-sm text-muted-foreground">
            — {item.author}
          </p>
        )}

        {/* Poll options */}
        {item.pollOptions && (
          <div className="space-y-2 mt-4">
            {item.pollOptions.map((option, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setPollVoted(idx);
                }}
                className={`block w-full text-left px-4 py-2 rounded border transition-all ${
                  pollVoted === idx
                    ? "bg-accent/20 border-accent text-accent"
                    : "bg-muted/20 border-border hover:border-accent/50"
                }`}
              >
                {option}
                {pollVoted === idx && (
                  <span className="ml-2 text-xs">
                    ({Math.floor(Math.random() * 100)}%)
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Engagement metrics */}
        {item.type !== "notification" && (
          <div className="flex items-center justify-between text-muted-foreground text-sm pt-2">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setLiked(!liked);
              }}
              className={`flex items-center gap-2 transition-colors ${liked ? 'text-destructive' : 'hover:text-foreground'}`}
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
              <span>{(item.likes || 0).toLocaleString()}</span>
            </button>
            
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              <span>{(item.comments || 0).toLocaleString()}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              <span>{(item.views || 0).toLocaleString()}</span>
            </div>
            
            <button 
              onClick={(e) => e.stopPropagation()}
              className="hover:text-foreground transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
