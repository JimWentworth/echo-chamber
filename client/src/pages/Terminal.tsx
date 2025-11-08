import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Loader2, Terminal as TerminalIcon, Home } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";

interface Message {
  type: "system" | "narration" | "choice" | "user";
  content: string;
  timestamp: number;
}

export default function Terminal() {
  const { user, loading: authLoading } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentSceneId, setCurrentSceneId] = useState<string>("act1_intro");
  const [isLoadingNarration, setIsLoadingNarration] = useState(false);
  const [choices, setChoices] = useState<any[]>([]);
  const [isEnding, setIsEnding] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showCursor, setShowCursor] = useState(true);

  const getNarrationMutation = trpc.narrative.getNarration.useMutation();
  const makeChoiceMutation = trpc.narrative.makeChoice.useMutation();
  const resetMutation = trpc.narrative.reset.useMutation();
  const [, setLocation] = useLocation();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (user && messages.length === 0) {
      addSystemMessage("ECHO CHAMBER v1.0 - DIGITAL CONSCIOUSNESS SIMULATION");
      addSystemMessage("Initializing neural pathways...");
      setTimeout(() => {
        addSystemMessage("Connection established.");
        addSystemMessage("");
        loadScene("act1_intro");
      }, 1500);
    }
  }, [user]);

  const addSystemMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      { type: "system", content, timestamp: Date.now() },
    ]);
  };

  const addNarrationMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      { type: "narration", content, timestamp: Date.now() },
    ]);
  };

  const addUserMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      { type: "user", content: `> ${content}`, timestamp: Date.now() },
    ]);
  };

  const loadScene = async (sceneId: string) => {
    setIsLoadingNarration(true);
    setChoices([]);

    try {
      const result = await getNarrationMutation.mutateAsync({ sceneId });
      
      setTimeout(() => {
        addSystemMessage(`[${result.title}]`);
        addSystemMessage("");
        
        setTimeout(() => {
          addNarrationMessage(result.narration);
          addSystemMessage("");
          
          if (result.isEnding) {
            setIsEnding(true);
            setTimeout(() => {
              addSystemMessage("--- END OF SIMULATION ---");
              addSystemMessage("");
              addSystemMessage("Type 'restart' to begin again.");
            }, 2000);
          } else {
            setChoices(result.choices);
          }
          
          setIsLoadingNarration(false);
        }, 800);
      }, 500);
    } catch (error) {
      console.error("Failed to load scene:", error);
      addSystemMessage("ERROR: Failed to load narrative data.");
      setIsLoadingNarration(false);
    }
  };

  const handleChoice = async (choice: any) => {
    addUserMessage(choice.text);
    setChoices([]);
    setIsLoadingNarration(true);

    try {
      await makeChoiceMutation.mutateAsync({
        sceneId: currentSceneId,
        choiceKey: choice.key,
        choiceValue: choice.text,
        nextSceneId: choice.nextScene,
        weight: choice.weight,
      });

      setCurrentSceneId(choice.nextScene);
      
      setTimeout(() => {
        addSystemMessage("");
        addSystemMessage("Processing choice...");
        setTimeout(() => {
          loadScene(choice.nextScene);
        }, 1000);
      }, 500);
    } catch (error) {
      console.error("Failed to make choice:", error);
      addSystemMessage("ERROR: Failed to process choice.");
      setIsLoadingNarration(false);
    }
  };

  const handleRestart = async () => {
    try {
      await resetMutation.mutateAsync();
      setMessages([]);
      setCurrentSceneId("act1_intro");
      setIsEnding(false);
      setChoices([]);
      
      addSystemMessage("ECHO CHAMBER v1.0 - DIGITAL CONSCIOUSNESS SIMULATION");
      addSystemMessage("Reinitializing...");
      setTimeout(() => {
        addSystemMessage("Connection established.");
        addSystemMessage("");
        loadScene("act1_intro");
      }, 1500);
    } catch (error) {
      console.error("Failed to restart:", error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl w-full space-y-6 text-center">
          <div className="flex justify-center mb-8">
            <TerminalIcon className="w-16 h-16 text-primary terminal-text" />
          </div>
          <h1 className="text-4xl font-bold text-primary terminal-text mb-4">
            TERMINAL MODE
          </h1>
          <p className="text-lg text-muted-foreground mb-2">
            A contemplative journey through digital consciousness
          </p>
          <p className="text-sm text-muted-foreground mb-8">
            Enter the simulation and question the nature of reality itself.
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = getLoginUrl()}
            className="font-mono"
          >
            INITIALIZE CONNECTION
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen scanlines">
      <div className="container max-w-4xl py-8">
        <div className="border border-border bg-card rounded-t-sm p-2 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive"></div>
            <div className="w-3 h-3 rounded-full bg-accent"></div>
            <div className="w-3 h-3 rounded-full bg-primary"></div>
          </div>
          <div className="flex-1 text-center text-sm text-muted-foreground font-mono">
            echo-chamber://simulation/active
          </div>
        </div>

        <div className="border-x border-b border-border bg-card/50 backdrop-blur-sm rounded-b-sm p-6 min-h-[600px] max-h-[600px] overflow-y-auto">
          <div className="space-y-3 font-mono text-sm">
            {messages.map((msg, idx) => (
              <div key={idx} className={getMessageClassName(msg.type)}>
                {msg.content}
              </div>
            ))}

            {isLoadingNarration && (
              <div className="text-primary flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading...</span>
              </div>
            )}

            {choices.length > 0 && !isLoadingNarration && (
              <div className="space-y-2 mt-4">
                <div className="text-secondary">Available actions:</div>
                {choices.map((choice, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleChoice(choice)}
                    className="block w-full text-left px-3 py-2 border border-primary/30 hover:border-primary hover:bg-primary/10 transition-colors rounded-sm text-primary"
                  >
                    [{idx + 1}] {choice.text}
                  </button>
                ))}
              </div>
            )}

            {isEnding && (
              <div className="mt-4">
                <Button
                  onClick={handleRestart}
                  variant="outline"
                  className="font-mono"
                >
                  RESTART SIMULATION
                </Button>
              </div>
            )}

            <div className="flex items-center gap-1">
              <span className="text-primary">{">"}</span>
              {showCursor && (
                <span className="inline-block w-2 h-4 bg-primary terminal-cursor"></span>
              )}
            </div>

            <div ref={messagesEndRef} />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLocation("/")}
            className="font-mono"
          >
            <Home className="w-4 h-4 mr-2" />
            BACK TO MODES
          </Button>
          <div className="text-xs text-muted-foreground font-mono">
            A philosophical exploration of AI, identity, and reality
          </div>
        </div>
      </div>
    </div>
  );
}

function getMessageClassName(type: string): string {
  switch (type) {
    case "system":
      return "text-secondary";
    case "narration":
      return "text-foreground leading-relaxed";
    case "user":
      return "text-primary font-semibold";
    default:
      return "text-foreground";
  }
}
