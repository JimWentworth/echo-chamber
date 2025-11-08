import { Button } from "@/components/ui/button";
import { Terminal, Zap, Clock } from "lucide-react";
import { useLocation } from "wouter";

export default function ModeSelect() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary terminal-text mb-4 glitch" data-text="ECHO CHAMBER">
            ECHO CHAMBER
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            Choose Your Reality
          </p>
          <p className="text-sm text-muted-foreground/70">
            Three paths to explore simulacra and hyperreality
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Terminal Mode */}
          <button
            onClick={() => setLocation("/terminal")}
            className="group relative overflow-hidden border-2 border-primary/30 hover:border-primary bg-card/50 backdrop-blur-sm rounded-lg p-8 transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <Terminal className="w-16 h-16 text-primary mx-auto mb-4 terminal-text" />
              <h2 className="text-2xl font-bold text-primary mb-3">TERMINAL MODE</h2>
              <p className="text-sm text-muted-foreground mb-4">
                A contemplative journey through three acts of digital awakening. Text-based narrative with meaningful choices.
              </p>
              <div className="flex flex-wrap gap-2 justify-center text-xs">
                <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Slow Burn</span>
                <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Deep Narrative</span>
                <span className="px-2 py-1 bg-primary/10 border border-primary/30 rounded">Retro Aesthetic</span>
              </div>
            </div>
          </button>

          {/* Scroll Mode */}
          <button
            onClick={() => setLocation("/scroll")}
            className="group relative overflow-hidden border-2 border-accent/30 hover:border-accent bg-card/50 backdrop-blur-sm rounded-lg p-8 transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <Zap className="w-16 h-16 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-accent mb-3">SCROLL MODE</h2>
              <p className="text-sm text-muted-foreground mb-4">
                A rapid-fire hyperreal feed. Infinite scroll through fragmented reality, algorithmic chaos, and digital overstimulation.
              </p>
              <div className="flex flex-wrap gap-2 justify-center text-xs">
                <span className="px-2 py-1 bg-accent/10 border border-accent/30 rounded">Fast-Paced</span>
                <span className="px-2 py-1 bg-accent/10 border border-accent/30 rounded">Visual Overload</span>
                <span className="px-2 py-1 bg-accent/10 border border-accent/30 rounded">TikTok Vibes</span>
              </div>
            </div>
          </button>

          {/* Timeline Mode */}
          <button
            onClick={() => setLocation("/timeline")}
            className="group relative overflow-hidden border-2 border-secondary/30 hover:border-secondary bg-card/50 backdrop-blur-sm rounded-lg p-8 transition-all hover:scale-105 hover:shadow-lg hover:shadow-secondary/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <Clock className="w-16 h-16 text-secondary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-secondary mb-3">TIMELINE MODE</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Flash through 40,000 years of reality's evolution. From cave paintings to AI, see how each era redefined what's "real."
              </p>
              <div className="flex flex-wrap gap-2 justify-center text-xs">
                <span className="px-2 py-1 bg-secondary/10 border border-secondary/30 rounded">Historical</span>
                <span className="px-2 py-1 bg-secondary/10 border border-secondary/30 rounded">Auto-Advance</span>
                <span className="px-2 py-1 bg-secondary/10 border border-secondary/30 rounded">Perspective Shift</span>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-8 text-center text-xs text-muted-foreground">
          All three modes explore the same philosophical themes through different lenses
        </div>
      </div>
    </div>
  );
}
